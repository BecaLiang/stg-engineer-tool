import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Label } from "../../../ui/label";
import { Textarea } from "../../../ui/textarea";
import { Button } from "../../../ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs";
import { X, Sparkles, Search, Download } from "lucide-react";
import { refineDescription, getSimilarQuestions, getDownloadFileSignedURL } from "wasp/client/operations";
import { toast } from "sonner";
import FileUpload from "./FileUpload";
import { Question } from "../types";

interface QuestionFormProps {
  question: Question;
  customerName: string;
  onQuestionChange: (questionId: string, field: string, value: string | any[]) => void;
  onRemoveQuestion: (questionId: string) => void;
  isRemovable: boolean;
}

const QuestionForm: React.FC<QuestionFormProps> = ({
  question,
  customerName,
  onQuestionChange,
  onRemoveQuestion,
  isRemovable,
}) => {
  const { t } = useTranslation();
  const [isSearching, setIsSearching] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [similarQuestions, setSimilarQuestions] = useState<any[]>([]);
  const [customerSpecifications, setCustomerSpecifications] = useState<any[]>([]);
  const [showSimilarResults, setShowSimilarResults] = useState(false);
  const [downloadingFiles, setDownloadingFiles] = useState<Set<string>>(new Set());

  const handleSearchSimilarQuestions = async () => {
    if (!question.description.trim()) {
      toast.error(t('CreateEQ.validation.enterTextFirst'));
      return;
    }

    setIsSearching(true);
    try {
      const result = await getSimilarQuestions({ questionId: question.id || '', text: question.description, customerName });
      
      if (result && typeof result === 'object' && 'questions' in result && 'specifications' in result) {
        const questions = Array.isArray(result.questions) ? result.questions : [];
        const specifications = Array.isArray(result.specifications) ? result.specifications : [];
        
        setSimilarQuestions(questions);
        setCustomerSpecifications(specifications);
        setShowSimilarResults(true);
        
        toast.success(t('CreateEQ.question.searchSuccess', { 
          count: questions.length, 
          specCount: specifications.length 
        }));
      } else {
        setSimilarQuestions([]);
        setCustomerSpecifications([]);
        setShowSimilarResults(true);
        toast.info(t('CreateEQ.question.searchNoResults'));
      }
    } catch (error) {
      console.error("Error searching similar questions:", error);
      toast.error(t('CreateEQ.question.searchFailed'));
    } finally {
      setIsSearching(false);
    }
  };

  const handleAIAnalysis = async () => {
    if (!question.description.trim()) {
      toast.error(t('CreateEQ.validation.enterTextFirst'));
      return;
    }

    setIsAnalyzing(true);
    try {
      // Extract image keys from uploaded files instead of converting to base64
      const imageKeys = [];
      if (question.descriptionImages && question.descriptionImages.length > 0) {
        for (const file of question.descriptionImages) {
          if (file.key && file.type && file.type.startsWith('image/')) {
            imageKeys.push(file.key);
          }
        }
      }

      const result = await refineDescription({ 
        text: question.description,
        imageKeys: imageKeys.length > 0 ? imageKeys : undefined
      });
      
      if (result && result.length > 0) {
        onQuestionChange(question.id, 'description', result[0]);
        toast.success(t('CreateEQ.question.aiAnalysisSuccess'));
      } else {
        toast.error(t('CreateEQ.question.aiAnalysisFailed'));
      }
    } catch (error) {
      console.error("Error analyzing description:", error);
      toast.error(t('CreateEQ.question.aiAnalysisFailed'));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileDownload = async (specification: any) => {
    if (!specification.fileKey) {
      toast.error(t('CreateEQ.fileUpload.downloadFailed'));
      return;
    }

    const fileId = specification.id;
    setDownloadingFiles(prev => new Set(prev).add(fileId));

    try {
      const downloadUrl = await getDownloadFileSignedURL({ key: specification.fileKey });
      
      if (downloadUrl) {
        // Create a temporary link and trigger download
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = specification.originalFileName || specification.fileName || 'download';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        toast.success(t('CreateEQ.fileUpload.downloadSuccess'));
      } else {
        toast.error(t('CreateEQ.fileUpload.downloadFailed'));
      }
    } catch (error) {
      console.error('Error downloading file:', error);
      toast.error(t('CreateEQ.fileUpload.downloadFailed'));
    } finally {
      setDownloadingFiles(prev => {
        const newSet = new Set(prev);
        newSet.delete(fileId);
        return newSet;
      });
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return t('CreateEQ.question.notAvailable');
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return t('CreateEQ.question.notAvailable');
    }
  };

  const truncateText = (text: string, maxLength: number = 100) => {
    if (!text) return t('CreateEQ.question.notAvailable');
    return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
  };

  return (
    <Card className="relative">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg">{t('CreateEQ.question.title')} {question.no}</CardTitle>
        {isRemovable && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onRemoveQuestion(question.id)}
            className="h-8 w-8 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Description Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={`description-${question.id}`}>{t('CreateEQ.question.description')}</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAIAnalysis}
                disabled={isAnalyzing || !question.description.trim()}
                className="flex items-center gap-2"
              >
                <Sparkles className="h-3 w-3" />
                {isAnalyzing ? t('CreateEQ.question.analyzing') : t('CreateEQ.question.aiAnalysis')}
              </Button>
            </div>
            <Textarea
              id={`description-${question.id}`}
              value={question.description}
              onChange={(e) => onQuestionChange(question.id, 'description', e.target.value)}
              placeholder={t('CreateEQ.question.descriptionPlaceholder')}
              className="min-h-[100px]"
            />
          </div>

          <FileUpload
            label={t('CreateEQ.fileUpload.uploadImage')}
            accept="image/*"
            files={question.descriptionImages}
            onFilesChange={(files) => onQuestionChange(question.id, 'descriptionImages', files)}
            description={t('CreateEQ.fileUpload.limitDescription')}
          />
        </div>

        {/* Engineer Suggestion Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor={`suggestion-${question.id}`}>{t('CreateEQ.question.engineerSuggestion')}</Label>
            <Textarea
              id={`suggestion-${question.id}`}
              value={question.suggestion}
              onChange={(e) => onQuestionChange(question.id, 'suggestion', e.target.value)}
              placeholder={t('CreateEQ.question.engineerSuggestionPlaceholder')}
              className="min-h-[100px]"
            />
          </div>

          {/* Search Similar Questions Button */}
          <div className="flex justify-start">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSearchSimilarQuestions}
              disabled={isSearching || !question.description.trim()}
              className="flex items-center gap-2"
            >
              <Search className="h-3 w-3" />
              {isSearching ? t('CreateEQ.question.searching') : t('CreateEQ.question.searchSimilar')}
            </Button>
          </div>

          {/* Similar Results with Tabs */}
          {showSimilarResults && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>{t('CreateEQ.question.searchSimilar')} ({similarQuestions.length + customerSpecifications.length} {t('CreateEQ.question.found')})</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSimilarResults(false)}
                  className="h-6 w-6 p-0"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
              
              {(similarQuestions.length > 0 || customerSpecifications.length > 0) ? (
                <div className="border rounded-md">
                  <Tabs defaultValue="questions" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="questions" className="flex items-center gap-2">
                        {t('CreateEQ.question.tabs.questions')} ({similarQuestions.length})
                      </TabsTrigger>
                      <TabsTrigger value="specifications" className="flex items-center gap-2">
                        {t('CreateEQ.question.tabs.specifications')} ({customerSpecifications.length})
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="questions" className="mt-0">
                      {similarQuestions.length > 0 ? (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[80px]">{t('CreateEQ.question.tableHeaders.no')}</TableHead>
                              <TableHead>{t('CreateEQ.question.tableHeaders.description')}</TableHead>
                              <TableHead>{t('CreateEQ.question.tableHeaders.suggestion')}</TableHead>
                              <TableHead>{t('CreateEQ.question.tableHeaders.customerResponse')}</TableHead>
                              <TableHead className="w-[100px]">{t('CreateEQ.question.tableHeaders.similarity')}</TableHead>
                              <TableHead className="w-[100px]">{t('CreateEQ.question.tableHeaders.date')}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {similarQuestions.map((similarQuestion, index) => (
                              <TableRow key={similarQuestion.id || index}>
                                <TableCell className="font-medium">
                                  {similarQuestion.no || t('CreateEQ.question.notAvailable')}
                                </TableCell>
                                <TableCell>
                                  <div className="max-w-xs">
                                    <p className="text-sm" title={similarQuestion.description}>
                                      {truncateText(similarQuestion.description)}
                                    </p>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="max-w-xs">
                                    <p className="text-sm" title={similarQuestion.suggestion}>
                                      {truncateText(similarQuestion.suggestion)}
                                    </p>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="max-w-xs">
                                    <p className="text-sm" title={similarQuestion.customerResponse}>
                                      {truncateText(similarQuestion.customerResponse)}
                                    </p>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <span className="text-sm font-medium">
                                    {similarQuestion.similarity_score 
                                      ? `${(similarQuestion.similarity_score * 100).toFixed(1)}%`
                                      : t('CreateEQ.question.notAvailable')}
                                  </span>
                                </TableCell>
                                <TableCell>
                                  <span className="text-sm text-muted-foreground">
                                    {formatDate(similarQuestion.createdAt)}
                                  </span>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      ) : (
                        <div className="text-center py-4 text-muted-foreground">
                          {t('CreateEQ.question.noSimilarFound')}
                        </div>
                      )}
                    </TabsContent>
                    
                    <TabsContent value="specifications" className="mt-0">
                      {customerSpecifications.length > 0 ? (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>{t('CreateEQ.question.tableHeaders.customer')}</TableHead>
                              <TableHead>{t('CreateEQ.question.tableHeaders.fileName')}</TableHead>
                              <TableHead>{t('CreateEQ.question.tableHeaders.content')}</TableHead>
                              <TableHead className="w-[80px]">{t('CreateEQ.question.tableHeaders.page')}</TableHead>
                              <TableHead className="w-[100px]">{t('CreateEQ.question.tableHeaders.similarity')}</TableHead>
                              <TableHead className="w-[100px]">{t('CreateEQ.question.tableHeaders.date')}</TableHead>
                              <TableHead className="w-[80px]">{t('CreateEQ.question.tableHeaders.action')}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {customerSpecifications.map((specification, index) => (
                              <TableRow key={specification.id || index}>
                                <TableCell className="font-medium">
                                  {specification.customerName || t('CreateEQ.question.notAvailable')}
                                </TableCell>
                                <TableCell>
                                  <div className="max-w-xs">
                                    <p className="text-sm" title={specification.fileName}>
                                      {truncateText(specification.fileName)}
                                    </p>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <div className="max-w-xs">
                                    <p className="text-sm" title={specification.content}>
                                      {truncateText(specification.content, 150)}
                                    </p>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  <span className="text-sm">
                                    {specification.pageNumber || t('CreateEQ.question.notAvailable')}
                                  </span>
                                </TableCell>
                                <TableCell>
                                  <span className="text-sm font-medium">
                                    {specification.similarity_score 
                                      ? `${(specification.similarity_score * 100).toFixed(1)}%`
                                      : t('CreateEQ.question.notAvailable')}
                                  </span>
                                </TableCell>
                                <TableCell>
                                  <span className="text-sm text-muted-foreground">
                                    {formatDate(specification.createdAt)}
                                  </span>
                                </TableCell>
                                <TableCell>
                                  {specification.fileKey && (
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleFileDownload(specification)}
                                      disabled={downloadingFiles.has(specification.id)}
                                      className="h-8 w-8 p-0"
                                    >
                                      <Download className="h-3 w-3" />
                                    </Button>
                                  )}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      ) : (
                        <div className="text-center py-4 text-muted-foreground">
                          {t('CreateEQ.question.noSpecificationsFound')}
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </div>
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  {t('CreateEQ.question.noSimilarFound')}
                </div>
              )}
            </div>
          )}

          <FileUpload
            label={t('CreateEQ.fileUpload.attachment')}
            accept="image/*"
            files={question.suggestionImages}
            onFilesChange={(files) => onQuestionChange(question.id, 'suggestionImages', files)}
            description={t('CreateEQ.fileUpload.limitDescription')}
          />
        </div>

        {/* Customer Response Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor={`customerResponse-${question.id}`}>{t('CreateEQ.question.customerResponse')}</Label>
            <Textarea
              id={`customerResponse-${question.id}`}
              value={question.customerResponse || ''}
              onChange={(e) => onQuestionChange(question.id, 'customerResponse', e.target.value)}
              placeholder={t('CreateEQ.question.customerResponsePlaceholder')}
              className="min-h-[100px]"
            />
          </div>

          <FileUpload
            label={t('CreateEQ.fileUpload.customerResponseAttachment')}
            accept="image/*"
            files={question.customerResponseImages || []}
            onFilesChange={(files) => onQuestionChange(question.id, 'customerResponseImages', files)}
            description={t('CreateEQ.fileUpload.limitDescription')}
          />
        </div>
      </CardContent>
    </Card>
  );
};

export default QuestionForm; 