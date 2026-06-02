import React, { useState } from "react";
import { useAction } from "wasp/client/operations";
import { translateText } from "wasp/client/operations";
import { useTranslation } from "react-i18next";
import DefaultLayout from "../layout/DefaultLayout";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Languages, Loader2, FileText, Image, Globe } from "lucide-react";
import { toast } from "../../hooks/use-toast";
import {
  LanguageSelector,
  TextTranslator,
  DocumentTranslator,
  ImageTranslator,
  TranslationResult,
  UsageInstructions
} from './components';

const Translator = () => {
  const { t } = useTranslation();
  const translateTextAction = useAction(translateText);
  
  const [sourceLanguage, setSourceLanguage] = useState("auto");
  const [targetLanguage, setTargetLanguage] = useState("zh");
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [detectedLanguage, setDetectedLanguage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("text");

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      toast({
        title: t('Translator.messages.emptyText'),
        description: t('Translator.messages.emptyText'),
        variant: "destructive",
      });
      return;
    }

    if (targetLanguage === "auto") {
      toast({
        title: "Error", 
        description: "Please select a target language",
        variant: "destructive",
      });
      return;
    }

    setIsTranslating(true);
    try {
      const result = await translateTextAction({
        text: inputText,
        targetLanguage: targetLanguage,
        ...(sourceLanguage !== "auto" && { sourceLanguage }),
      });

      setTranslatedText(result.translatedText);
      if (result.detectedSourceLanguage) {
        setDetectedLanguage(result.detectedSourceLanguage);
      }
      
      toast({
        title: t('Translator.messages.translationSuccess'),
        description: t('Translator.messages.translationSuccess'),
      });
    } catch (error) {
      console.error("Translation error:", error);
      toast({
        title: t('Translator.messages.translationError'),
        description: t('Translator.messages.translationError'),
        variant: "destructive",
      });
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSwapLanguages = () => {
    if (sourceLanguage === "auto") return;
    
    const newSource = targetLanguage;
    const newTarget = sourceLanguage;
    
    setSourceLanguage(newSource);
    setTargetLanguage(newTarget);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const handleDocumentExtracted = (text: string) => {
    setInputText(text);
    setActiveTab("text"); // Switch to text tab to show extracted content
  };

  const handleImageTextExtracted = (text: string) => {
    setInputText(text);
    setActiveTab("text"); // Switch to text tab to show extracted content
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Languages className="h-6 w-6" />
            {t('Translator.title')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Language Selection */}
          <LanguageSelector
            sourceLanguage={sourceLanguage}
            targetLanguage={targetLanguage}
            onSourceLanguageChange={setSourceLanguage}
            onTargetLanguageChange={setTargetLanguage}
            onSwapLanguages={handleSwapLanguages}
          />

          {/* Input Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="text" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                {t('Translator.tabs.text')}
              </TabsTrigger>
              <TabsTrigger value="document" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                {t('Translator.tabs.document')}
              </TabsTrigger>
              <TabsTrigger value="image" className="flex items-center gap-2">
                <Image className="h-4 w-4" />
                {t('Translator.tabs.image')}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="text">
              <TextTranslator
                inputText={inputText}
                onInputTextChange={setInputText}
              />
            </TabsContent>

            <TabsContent value="document">
              <DocumentTranslator
                onDocumentExtracted={handleDocumentExtracted}
              />
            </TabsContent>

            <TabsContent value="image">
              <ImageTranslator
                onImageTextExtracted={handleImageTextExtracted}
              />
            </TabsContent>
          </Tabs>

          {/* Translate Button */}
          <div className="flex justify-center">
            <Button
              onClick={handleTranslate}
              disabled={isTranslating || !inputText.trim()}
              className="px-8 py-2 text-lg"
              size="lg"
            >
              {isTranslating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {t('Translator.translating')}
                </>
              ) : (
                <>
                  <Languages className="mr-2 h-4 w-4" />
                  {t('Translator.translateButton')}
                </>
              )}
            </Button>
          </div>

          {/* Translation Result */}
          <TranslationResult
            translatedText={translatedText}
            detectedLanguage={detectedLanguage}
            sourceLanguage={sourceLanguage}
            targetLanguage={targetLanguage}
          />

          {/* Usage Instructions */}
          <UsageInstructions />
        </CardContent>
      </Card>
    </div>
  );
};

export default DefaultLayout(Translator);