import React, { useState, useEffect, useCallback } from "react";
import { useAction, useQuery } from "wasp/client/operations";
import {
  updateEQ,
  getEQs,
  createQuestion as createQuestionActionWasp,
  updateQuestion as updateQuestionActionWasp,
  deleteQuestion as deleteQuestionActionWasp,
} from "wasp/client/operations";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Separator } from "../../ui/separator";
import { toast } from "sonner";
import { Save } from "lucide-react";
import DefaultLayout from "../layout/DefaultLayout";
import EQInformationForm from "../CreateEQ/components/EQInformationForm";
import EQList from "../CreateEQ/components/EQList";
import { Question, EQFormData } from "../CreateEQ/types";

const haveQuestionsChanged = (q1: Question, q2: Question) => {
  if (q1.no !== q2.no || 
      q1.description !== q2.description || 
      q1.suggestion !== q2.suggestion || 
      q1.customerResponse !== q2.customerResponse) {
    return true;
  }
  const getImageIds = (images: any[]) => images.map(img => img.id).sort().join(',');
  if (getImageIds(q1.descriptionImages) !== getImageIds(q2.descriptionImages) ||
      getImageIds(q1.suggestionImages) !== getImageIds(q2.suggestionImages) ||
      getImageIds(q1.customerResponseImages) !== getImageIds(q2.customerResponseImages)) {
    return true;
  }
  return false;
};

const EditEQ = () => {
  const { t } = useTranslation();
  const { eqId } = useParams<{ eqId: string }>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [originalQuestions, setOriginalQuestions] = useState<Question[]>([]);

  const updateEQAction = useAction(updateEQ);
  const createQuestionAction = useAction(createQuestionActionWasp);
  const updateQuestionAction = useAction(updateQuestionActionWasp);
  const deleteQuestionAction = useAction(deleteQuestionActionWasp);

  const { data: eqResult, isLoading: eqIsLoading, error: eqError, refetch: refetchEQ } = useQuery(
    getEQs,
    eqId ? { where: { id: eqId }, take: 1 } : undefined,
    { enabled: !!eqId }
  );

  const [formData, setFormData] = useState<EQFormData>({
    customerName: "",
    stgPN: [],
    engineerName: "",
    viaPluggingType: "",
    baseMaterial: "",
    customerPN: [],
    factoryPN: [],
    date: new Date().toISOString().split('T')[0],
    panelSize: "",
    solderMask: "",
    status: "Pending",
    approvalStatement: "",
  });

  const [questions, setQuestions] = useState<Question[]>([
    {
      id: `question-${Date.now()}`,
      no: "1",
      description: "",
      suggestion: "",
      customerResponse: "",
      descriptionImages: [],
      suggestionImages: [],
      customerResponseImages: [],
    },
  ]);

  const mapAndSetFetchedData = useCallback((fetchedEQ: any) => {
    setFormData({
      customerName: fetchedEQ.customerName || "",
      stgPN: fetchedEQ.stgPN || [],
      engineerName: fetchedEQ.engineerName || "",
      viaPluggingType: fetchedEQ.viaPluggingType || "",
      baseMaterial: fetchedEQ.baseMaterial || "",
      customerPN: fetchedEQ.customerPN || [],
      factoryPN: fetchedEQ.factoryPN || [],
      date: fetchedEQ.createdAt ? new Date(fetchedEQ.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      panelSize: fetchedEQ.panelSize || "",
      solderMask: fetchedEQ.solderMask || "",
      status: fetchedEQ.status || "Pending",
      approvalStatement: fetchedEQ.approvalStatement || "",
    });

    const mappedQuestions = (fetchedEQ.questions && fetchedEQ.questions.length > 0) 
      ? fetchedEQ.questions.map((q: any, index: number) => ({
          id: q.id || `question-${Date.now()}-${index}`,
          no: q.no || (index + 1).toString(),
          description: q.description || "",
          suggestion: q.suggestion || "",
          customerResponse: q.customerResponse || "",
          descriptionImages: q.descriptionImages?.map((img: any) => ({ ...img, id: img.id })) || [],
          suggestionImages: q.suggestionImages?.map((img: any) => ({ ...img, id: img.id })) || [],
          customerResponseImages: q.customerResponseImages?.map((img: any) => ({ ...img, id: img.id })) || [],
        }))
      : [{
          id: `question-${Date.now()}`,
          no: "1",
          description: "",
          suggestion: "",
          customerResponse: "",
          descriptionImages: [],
          suggestionImages: [],
          customerResponseImages: [],
        }];
    setQuestions(mappedQuestions);
    setOriginalQuestions(JSON.parse(JSON.stringify(mappedQuestions)));
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (eqResult && eqResult.data && eqResult.data.length > 0) {
      mapAndSetFetchedData(eqResult.data[0]);
    } else if (eqId && !eqIsLoading && eqResult && eqResult.data && eqResult.data.length === 0) {
      toast.error(t('EditEQ.notFound'));
      setIsLoading(false);
    }
    
    if (eqError) {
      toast.error(t('EditEQ.fetchError', { message: eqError.message || 'Unknown error' }));
      setIsLoading(false);
    }
  }, [eqResult, eqIsLoading, eqError, eqId, t, mapAndSetFetchedData]);

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!eqId) {
      toast.error(t('EditEQ.validation.noEqId'));
      return;
    }

    if (!formData.customerName.trim()) {
      toast.error(t('EditEQ.validation.customerNameRequired'));
      return;
    }

    if (questions.length === 0) {
      toast.error(t('EditEQ.validation.addAtLeastOneQuestion'));
      return;
    }
    const hasValidQuestionContent = questions.some(q =>
      q.description.trim() || q.suggestion.trim() || q.customerResponse.trim()
    );
    if (!hasValidQuestionContent) {
      toast.error(t('EditEQ.validation.addContentToQuestion'));
      return;
    }

    setIsSubmitting(true);
    let eqUpdateSuccessful = false;

    try {
      const fileName = `${formData.customerName.replace(/[^a-zA-Z0-9]/g, '_')}_${formData.date || new Date().toISOString().split('T')[0]}`;
      
      await updateEQAction({
        id: eqId,
        customerName: formData.customerName,
        engineerName: formData.engineerName || undefined,
        fileName: fileName,
        baseMaterial: formData.baseMaterial || undefined,
        solderMask: formData.solderMask || undefined,
        viaPluggingType: formData.viaPluggingType || undefined,
        panelSize: formData.panelSize || undefined,
        status: formData.status || undefined,
        customerPN: formData.customerPN,
        factoryPN: formData.factoryPN,
        stgPN: formData.stgPN,
      });
      eqUpdateSuccessful = true;
      toast.success(t('EditEQ.submit.eqUpdateSuccess'));

      const questionPromises = [];

      for (const originalQuestion of originalQuestions) {
        if (!questions.find(q => q.id === originalQuestion.id)) {
          questionPromises.push(
            deleteQuestionAction({ id: originalQuestion.id })
              .then(() => toast.info(t('EditEQ.submit.questionDeleted', { no: originalQuestion.no })))
              .catch(err => toast.error(t('EditEQ.submit.questionDeleteFailed', { no: originalQuestion.no, message: err.message })))
          );
        }
      }

      for (const currentQuestion of questions) {
        const originalQuestion = originalQuestions.find(oq => oq.id === currentQuestion.id);
        const questionPayload = {
          no: currentQuestion.no,
          description: currentQuestion.description || undefined,
          suggestion: currentQuestion.suggestion || undefined,
          customerResponse: currentQuestion.customerResponse || undefined,
          descriptionImageIds: currentQuestion.descriptionImages.map(img => img.id).filter(id => id && !id.startsWith('img-')),
          suggestionImageIds: currentQuestion.suggestionImages.map(img => img.id).filter(id => id && !id.startsWith('img-')),
          customerResponseImageIds: currentQuestion.customerResponseImages.map(img => img.id).filter(id => id && !id.startsWith('img-')),
        };

        if (currentQuestion.id.startsWith('question-')) {
          questionPromises.push(
            createQuestionAction({ ...questionPayload, EQId: eqId })
              .then(() => toast.success(t('EditEQ.submit.questionCreated', { no: currentQuestion.no })))
              .catch(err => toast.error(t('EditEQ.submit.questionCreateFailed', { no: currentQuestion.no, message: err.message })))
          );
        } else if (originalQuestion && haveQuestionsChanged(originalQuestion, currentQuestion)) {
           questionPromises.push(
            updateQuestionAction({ id: currentQuestion.id, ...questionPayload })
              .then(() => toast.success(t('EditEQ.submit.questionUpdated', { no: currentQuestion.no })))
              .catch(err => toast.error(t('EditEQ.submit.questionUpdateFailed', { no: currentQuestion.no, message: err.message })))
          );
        }
      }
      
      await Promise.all(questionPromises);
      toast.success(t('EditEQ.submit.allQuestionsProcessed'));

      await refetchEQ();

    } catch (error: any) {
      console.error("Error processing EQ/Questions:", error);
      if (!eqUpdateSuccessful) {
        toast.error(t('EditEQ.submit.eqUpdateFailed', { message: error.message || 'Unknown error' }));
      } else {
         toast.error(t('EditEQ.submit.questionsOrRefetchFailed', { message: error.message || 'Unknown error' }));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!eqId) {
    return <div className="p-6 text-red-500">{t('EditEQ.noEqIdProvided')}</div>;
  }

  if (isLoading || (eqIsLoading && !eqResult)) { 
    return <div className="flex justify-center items-center h-screen">{t('EditEQ.loading')}</div>;
  }
  
  if (!isLoading && !eqResult?.data?.[0] && eqId) {
     return <div className="p-6 text-red-500">{t('EditEQ.notFoundOrError')}</div>;
  }

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <ScrollArea className="h-full">
        <div className="space-y-8 pr-4">
          <EQInformationForm
            formData={formData}
            onInputChange={handleInputChange}
          />
          <Separator />
          <EQList
            questions={questions}
            customerName={formData.customerName}
            onQuestionsChange={setQuestions}
          />
          <div className="flex justify-end pt-6">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting || eqIsLoading}
              size="lg"
              className="flex items-center gap-2"
            >
              <Save className="h-5 w-5" />
              {isSubmitting ? t('EditEQ.submit.updatingEQ') : t('EditEQ.submit.updateEQ')}
            </Button>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

export default DefaultLayout(EditEQ);
