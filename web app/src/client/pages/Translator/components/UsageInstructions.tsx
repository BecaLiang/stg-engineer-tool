import React from 'react';
import { Separator } from '../../../ui/separator';
import { useTranslation } from 'react-i18next';

const UsageInstructions: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <Separator />
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">{t('Translator.usageInstructions')}</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
            {t('Translator.instructions.selectLanguages')}
          </li>
          <li className="flex items-start gap-2">
            <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
            {t('Translator.instructions.enterText')}
          </li>
          <li className="flex items-start gap-2">
            <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
            {t('Translator.instructions.clickTranslate')}
          </li>
          <li className="flex items-start gap-2">
            <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
            {t('Translator.instructions.swapLanguages')}
          </li>
          <li className="flex items-start gap-2">
            <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
            {t('Translator.instructions.uploadDocuments')}
          </li>
          <li className="flex items-start gap-2">
            <span className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0"></span>
            {t('Translator.instructions.uploadImages')}
          </li>
        </ul>
      </div>
    </>
  );
};

export default UsageInstructions; 