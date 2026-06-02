import React from 'react';
import { Button } from '../../../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../../ui/select';
import { ArrowRightLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';

// Language options with their codes and flags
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

interface LanguageSelectorProps {
  sourceLanguage: string;
  targetLanguage: string;
  onSourceLanguageChange: (language: string) => void;
  onTargetLanguageChange: (language: string) => void;
  onSwapLanguages: () => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  sourceLanguage,
  targetLanguage,
  onSourceLanguageChange,
  onTargetLanguageChange,
  onSwapLanguages,
}) => {
  const { t } = useTranslation();

  const getLanguageOptions = () => {
    const autoDetectOption = { code: "auto", name: t('Translator.autoDetect'), flag: LANGUAGE_FLAGS.auto };
    const languageOptions = Object.keys(t('Translator.languages', { returnObjects: true })).map(code => ({
      code,
      name: t(`Translator.languages.${code}`),
      flag: LANGUAGE_FLAGS[code] || "🌍"
    }));
    return [autoDetectOption, ...languageOptions];
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex-1">
        <label className="text-sm font-medium text-muted-foreground mb-2 block">
          {t('Translator.sourceLanguage')}
        </label>
        <Select value={sourceLanguage} onValueChange={onSourceLanguageChange}>
          <SelectTrigger>
            <SelectValue placeholder={t('Translator.sourceLanguage')} />
          </SelectTrigger>
          <SelectContent>
            {getLanguageOptions().map((lang) => (
              <SelectItem key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <Button
        variant="outline"
        size="icon"
        onClick={onSwapLanguages}
        disabled={sourceLanguage === "auto"}
        className="mt-6"
        title={t('Translator.instructions.swapLanguages')}
      >
        <ArrowRightLeft className="h-4 w-4" />
      </Button>
      
      <div className="flex-1">
        <label className="text-sm font-medium text-muted-foreground mb-2 block">
          {t('Translator.targetLanguage')}
        </label>
        <Select value={targetLanguage} onValueChange={onTargetLanguageChange}>
          <SelectTrigger>
            <SelectValue placeholder={t('Translator.targetLanguage')} />
          </SelectTrigger>
          <SelectContent>
            {getLanguageOptions().filter(lang => lang.code !== "auto").map((lang) => (
              <SelectItem key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default LanguageSelector; 