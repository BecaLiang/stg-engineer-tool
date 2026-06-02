import React from 'react';
import { Button } from '../../../ui/button';
import { Badge } from '../../../ui/badge';
import { Separator } from '../../../ui/separator';
import { Copy, Volume2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from '../../../hooks/use-toast';

// Language flags mapping
const LANGUAGE_FLAGS: Record<string, string> = {
  auto: "🌐",
  en: "🇺🇸",
  zh: "🇨🇳",
  "zh-cn": "🇨🇳",
  "zh-tw": "🇹🇼",
  es: "🇪🇸",
  fr: "🇫🇷",
  de: "🇩🇪",
  ja: "🇯🇵",
  ko: "🇰🇷",
  ru: "🇷🇺",
  ar: "🇸🇦",
  pt: "🇵🇹",
  it: "🇮🇹",
  hi: "🇮🇳",
  th: "🇹🇭",
  vi: "🇻🇳",
  tr: "🇹🇷",
  pl: "🇵🇱",
  nl: "🇳🇱",
  sv: "🇸🇪",
};

interface TranslationResultProps {
  translatedText: string;
  detectedLanguage: string | null;
  sourceLanguage: string;
  targetLanguage: string;
}

const TranslationResult: React.FC<TranslationResultProps> = ({
  translatedText,
  detectedLanguage,
  sourceLanguage,
  targetLanguage,
}) => {
  const { t } = useTranslation();

  const getLanguageName = (code: string) => {
    if (code === "auto") return `${LANGUAGE_FLAGS.auto} ${t('Translator.autoDetect')}`;
    const flag = LANGUAGE_FLAGS[code] || "🌍";
    const name = t(`Translator.languages.${code}`, { defaultValue: code });
    return `${flag} ${name}`;
  };

  const getDetectedLanguageName = (code: string) => {
    return t(`Translator.languages.${code}`, { defaultValue: code });
  };

  const handleCopyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: t('Translator.results.copied'),
        description: t('Translator.results.copyToClipboard'),
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to copy text",
        variant: "destructive",
      });
    }
  };

  const handleTextToSpeech = (text: string, language: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      speechSynthesis.speak(utterance);
    } else {
      toast({
        title: "Not supported",
        description: "Text-to-speech is not supported in your browser",
        variant: "destructive",
      });
    }
  };

  if (!translatedText && !detectedLanguage) {
    return null;
  }

  return (
    <>
      <Separator />
      <div className="space-y-4">
        {detectedLanguage && sourceLanguage === "auto" && (
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {t('Translator.messages.detectedLanguage')}: {getDetectedLanguageName(detectedLanguage)}
            </Badge>
          </div>
        )}
        
        {translatedText && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-muted-foreground">
                {t('Translator.results.translated')} ({getLanguageName(targetLanguage)})
              </label>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleTextToSpeech(translatedText, targetLanguage)}
                  title="Listen to translation"
                >
                  <Volume2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopyToClipboard(translatedText)}
                  title={t('Translator.results.copyToClipboard')}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="bg-muted/50 rounded-lg p-4 min-h-[200px]">
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{translatedText}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default TranslationResult; 