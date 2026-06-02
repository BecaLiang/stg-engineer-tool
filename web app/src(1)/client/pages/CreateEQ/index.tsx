import React, { useState, useEffect } from "react";
import { useAction } from "wasp/client/operations";
import { createEQ } from "wasp/client/operations";
import { useTranslation } from "react-i18next";
import { Button } from "../../ui/button";
import { ScrollArea } from "../../ui/scroll-area";
import { Separator } from "../../ui/separator";
import { toast } from "sonner";
import { Save, RotateCcw } from "lucide-react";
import DefaultLayout from "../layout/DefaultLayout";
import EQInformationForm from "./components/EQInformationForm";
import EQList from "./components/EQList";
import { Question, EQFormData } from "./types";
import useLocalStorage from "../../hooks/useLocalStorage";

const CreateEQ = () => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const createEQAction = useAction(createEQ);

  // Default form data
  const defaultFormData: EQFormData = {
    customerName: "",
    stgPN: [],
    engineerName: "",
    viaPluggingType: "",
    baseMaterial: "",
    customerPN: [],
    factoryPN: [],
    date: new Date().toISOString().split('T')[0], // Default to today
    panelSize: "",
    solderMask: "",
    status: "Reviewing",
    approvalStatement: "",
  };

  // Default questions
  const defaultQuestions: Question[] = [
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
  ];

  // Use localStorage to persist form data and questions
  const [formData, setFormData] = useLocalStorage<EQFormData>("createEQ_formData", defaultFormData);
  const [questions, setQuestions] = useLocalStorage<Question[]>("createEQ_questions", defaultQuestions);

  // Check if form has unsaved changes
  const hasUnsavedChanges = () => {
    // Check if form data differs from default
    const formHasChanges = Object.keys(formData).some(key => {
      const currentValue = formData[key as keyof EQFormData];
      const defaultValue = defaultFormData[key as keyof EQFormData];
      
      if (Array.isArray(currentValue) && Array.isArray(defaultValue)) {
        return currentValue.length !== defaultValue.length || 
               currentValue.some((val, idx) => val !== defaultValue[idx]);
      }
      return currentValue !== defaultValue;
    });

    // Check if questions have content
    const questionsHaveContent = questions.some(q => 
      q.description.trim() || 
      q.suggestion.trim() || 
      q.customerResponse.trim() ||
      q.descriptionImages.length > 0 ||
      q.suggestionImages.length > 0 ||
      q.customerResponseImages.length > 0
    );

    return formHasChanges || questionsHaveContent;
  };

  // Add beforeunload warning for unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges()) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [formData, questions]);

  // Update localStorage whenever formData or questions change
  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
      lastSaved: new Date().toISOString(),
    }));
  };

  // Update questions with timestamp
  const handleQuestionsChange = (newQuestions: Question[]) => {
    setQuestions(newQuestions);
    // Also update formData timestamp when questions change
    setFormData(prev => ({
      ...prev,
      lastSaved: new Date().toISOString(),
    }));
  };

  // Format last saved time for display
  const formatLastSaved = (timestamp?: string) => {
    if (!timestamp) return null;
    
    try {
      const date = new Date(timestamp);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / (1000 * 60));
      
      if (diffMins < 1) {
        return t('CreateEQ.progress.justNow') || 'Just now';
      } else if (diffMins < 60) {
        return t('CreateEQ.progress.minutesAgo', { minutes: diffMins }) || `${diffMins} minutes ago`;
      } else {
        return date.toLocaleString();
      }
    } catch {
      return null;
    }
  };

  // Reset form function with confirmation
  const handleResetForm = () => {
    if (hasUnsavedChanges()) {
      const confirmed = window.confirm(
        t('CreateEQ.reset.confirmMessage') || 
        'Are you sure you want to reset the form? All unsaved changes will be lost.'
      );
      
      if (!confirmed) {
        return;
      }
    }

    // Clear localStorage
    localStorage.removeItem("createEQ_formData");
    localStorage.removeItem("createEQ_questions");
    
    // Reset to default values
    setFormData(defaultFormData);
    setQuestions(defaultQuestions);
    toast.success(t('CreateEQ.reset.success') || 'Form has been reset');
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.customerName.trim()) {
      toast.error(t('CreateEQ.validation.customerNameRequired'));
      return;
    }

    if (questions.length === 0) {
      toast.error(t('CreateEQ.validation.addAtLeastOneQuestion'));
      return;
    }

    // Check if at least one question has content
    const hasValidQuestion = questions.some(q => 
      q.description.trim() || q.suggestion.trim() || q.customerResponse.trim()
    );

    if (!hasValidQuestion) {
      toast.error(t('CreateEQ.validation.addContentToQuestion'));
      return;
    }

    setIsSubmitting(true);

    try {
      // Generate a filename based on customer name and date
      const fileName = `${formData.customerName.replace(/[^a-zA-Z0-9]/g, '_')}_${formData.date || new Date().toISOString().split('T')[0]}`;

      // Prepare questions data for submission
      const questionsData = questions.map(question => ({
        no: question.no,
        description: question.description || undefined,
        suggestion: question.suggestion || undefined,
        customerResponse: question.customerResponse || undefined,
        descriptionImageIds: question.descriptionImages.map(img => img.id),
        suggestionImageIds: question.suggestionImages.map(img => img.id),
        customerResponseImageIds: question.customerResponseImages.map(img => img.id),
      }));

      // Prepare STG P/N array
      const stgPN = formData.stgPN;

      await createEQAction({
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
        stgPN: stgPN,
        stgSignatures: [], // Empty for now, can be added later
        customerSignatures: [], // Empty for now, can be added later
        questions: questionsData,
      });

      toast.success(t('CreateEQ.submit.success'));
      
      // Clear localStorage data after successful submission
      localStorage.removeItem("createEQ_formData");
      localStorage.removeItem("createEQ_questions");
      
      // Reset form to default values
      setFormData(defaultFormData);
      setQuestions(defaultQuestions);

    } catch (error) {
      console.error("Error creating EQ:", error);
      toast.error(t('CreateEQ.submit.failed'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <ScrollArea className="h-full">
        <div className="space-y-8 pr-4">
          {/* Progress indicator */}
          {hasUnsavedChanges() && (
            <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
              <div className="flex justify-between items-center">
                <p className="text-sm text-blue-800">
                  {t('CreateEQ.progress.unsavedChanges') || 'Your progress is automatically saved. You can safely close this page and return later.'}
                </p>
                {formData.lastSaved && (
                  <p className="text-xs text-blue-600">
                    {t('CreateEQ.progress.lastSaved') || 'Last saved'}: {formatLastSaved(formData.lastSaved)}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* EQ Information Form */}
          <EQInformationForm
            formData={formData}
            onInputChange={handleInputChange}
          />

          <Separator />

          {/* EQ List (Questions) */}
          <EQList
            questions={questions}
            customerName={formData.customerName}
            onQuestionsChange={handleQuestionsChange}
          />

          {/* Submit and Reset Buttons at the bottom */}
          <div className="flex justify-end gap-4 pt-6">
            <Button
              onClick={handleResetForm}
              variant="outline"
              size="lg"
              className="flex items-center gap-2"
            >
              <RotateCcw className="h-5 w-5" />
              {t('CreateEQ.reset.resetForm') || 'Reset Form'}
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              size="lg"
              className="flex items-center gap-2"
            >
              <Save className="h-5 w-5" />
              {isSubmitting ? t('CreateEQ.submit.creatingEQ') : t('CreateEQ.submit.createEQ')}
            </Button>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
};

export default DefaultLayout(CreateEQ);