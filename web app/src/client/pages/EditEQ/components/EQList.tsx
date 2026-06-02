import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Alert, AlertDescription } from "../../../ui/alert";
import { Plus, MessageSquare, ChevronLeft, ChevronRight } from "lucide-react";
import QuestionForm from "./QuestionForm";
import { Question } from "../types";

interface EQListProps {
  questions: Question[];
  customerName: string;
  onQuestionsChange: (questions: Question[]) => void;
}

const EQList: React.FC<EQListProps> = ({ questions, customerName, onQuestionsChange }) => {
  const { t } = useTranslation();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Sort questions by their 'no' field to ensure correct order
  const sortedQuestions = [...questions].sort((a, b) => {
    const aNum = parseInt(a.no) || 0;
    const bNum = parseInt(b.no) || 0;
    return aNum - bNum;
  });

  // Ensure current question index is valid when questions change externally (like when loaded from DB)
  useEffect(() => {
    if (sortedQuestions.length > 0 && currentQuestionIndex >= sortedQuestions.length) {
      setCurrentQuestionIndex(sortedQuestions.length - 1);
    } else if (sortedQuestions.length === 0) {
      setCurrentQuestionIndex(0);
    }
  }, [sortedQuestions.length, currentQuestionIndex]);

  const addQuestion = () => {
    const newQuestion: Question = {
      id: `question-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      no: (questions.length + 1).toString(),
      description: "",
      suggestion: "",
      customerResponse: "",
      descriptionImages: [],
      suggestionImages: [],
      customerResponseImages: [],
    };

    const newQuestions = [...questions, newQuestion];
    onQuestionsChange(newQuestions);
    // Navigate to the newly added question (which will be at the end after sorting)
    setCurrentQuestionIndex(newQuestions.length - 1);
  };

  const removeQuestion = (questionId: string) => {
    const questionIndex = sortedQuestions.findIndex(q => q.id === questionId);
    const updatedQuestions = questions.filter(q => q.id !== questionId);
    // Renumber questions
    const renumberedQuestions = updatedQuestions.map((q, index) => ({
      ...q,
      no: (index + 1).toString(),
    }));
    onQuestionsChange(renumberedQuestions);
    
    // Adjust current question index after removal
    if (questionIndex === currentQuestionIndex && currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    } else if (currentQuestionIndex >= renumberedQuestions.length && renumberedQuestions.length > 0) {
      setCurrentQuestionIndex(renumberedQuestions.length - 1);
    }
  };

  const updateQuestion = (questionId: string, field: string, value: string | any[]) => {
    const updatedQuestions = questions.map(q =>
      q.id === questionId ? { ...q, [field]: value } : q
    );
    onQuestionsChange(updatedQuestions);
  };

  const navigateToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const goToNextQuestion = () => {
    if (currentQuestionIndex < sortedQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const currentQuestion = sortedQuestions[currentQuestionIndex];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          {t('CreateEQ.eqList.title')}
          {sortedQuestions.length > 0 && (
            <span className="text-sm text-muted-foreground">
              ({currentQuestionIndex + 1} of {sortedQuestions.length})
            </span>
          )}
        </CardTitle>
        <Button
          type="button"
          onClick={addQuestion}
          variant="outline"
          size="sm"
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          {t('CreateEQ.eqList.newQuestion')}
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Question Navigation Buttons */}
        {sortedQuestions.length > 0 && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2 items-center justify-center">
              {sortedQuestions.map((question, index) => (
                <Button
                  key={question.id}
                  type="button"
                  onClick={() => navigateToQuestion(index)}
                  variant={currentQuestionIndex === index ? "default" : "outline"}
                  size="sm"
                  className="min-w-[40px]"
                >
                  {question.no}
                </Button>
              ))}
            </div>
            
            {/* Navigation arrows for large numbers of questions */}
            {sortedQuestions.length > 1 && (
              <div className="flex items-center justify-between">
                <Button
                  type="button"
                  onClick={goToPreviousQuestion}
                  disabled={currentQuestionIndex === 0}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1"
                >
                  <ChevronLeft className="h-3 w-3" />
                  Previous
                </Button>
                <Button
                  type="button"
                  onClick={goToNextQuestion}
                  disabled={currentQuestionIndex === sortedQuestions.length - 1}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1"
                >
                  Next
                  <ChevronRight className="h-3 w-3" />
                </Button>
              </div>
            )}
          </div>
        )}

        {sortedQuestions.length === 0 ? (
          <Alert>
            <MessageSquare className="h-4 w-4" />
            <AlertDescription>
              {t('CreateEQ.eqList.noQuestionsAlert')}
            </AlertDescription>
          </Alert>
        ) : (
          <div>
            <QuestionForm
              key={currentQuestion.id}
              question={currentQuestion}
              onQuestionChange={updateQuestion}
              onRemoveQuestion={removeQuestion}
              isRemovable={sortedQuestions.length > 1}
              customerName={customerName}
            />
          </div>
        )}

        {/* Add Question Button at the bottom */}
        <div className="flex justify-center pt-4">
          <Button
            type="button"
            onClick={addQuestion}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            {t('CreateEQ.eqList.addAnotherQuestion')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default EQList; 