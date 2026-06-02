import React from 'react';
import { Textarea } from '../../../ui/textarea';
import { useTranslation } from 'react-i18next';

interface TextTranslatorProps {
  inputText: string;
  onInputTextChange: (text: string) => void;
}

const TextTranslator: React.FC<TextTranslatorProps> = ({
  inputText,
  onInputTextChange,
}) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium text-muted-foreground mb-2 block">
          {t('Translator.inputPlaceholder')}
        </label>
        <Textarea
          placeholder={t('Translator.inputPlaceholder')}
          value={inputText}
          onChange={(e) => onInputTextChange(e.target.value)}
          className="min-h-[200px] resize-none"
        />
      </div>
    </div>
  );
};

export default TextTranslator; 