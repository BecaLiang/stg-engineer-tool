import { HttpError } from 'wasp/server';
import { TranslationServiceClient } from '@google-cloud/translate';

interface TranslateTextArgs {
  text: string;
  targetLanguage: string;
  sourceLanguage?: string;
}

const translationClient = new TranslationServiceClient();

const projectId = 'still-fact-458318-f8';
const location = 'global';

export const translateText = async (args: TranslateTextArgs, context: any) => {
  if (!context.user) {
    throw new HttpError(401, 'User must be authenticated');
  }

  const { text, targetLanguage, sourceLanguage } = args;

  if (!text || text.trim().length === 0) {
    throw new HttpError(400, 'Text to translate is required');
  }

  if (!targetLanguage) {
    throw new HttpError(400, 'Target language is required');
  }

  try {
    // Construct request
    const request = {
      parent: `projects/${projectId}/locations/${location}`,
      contents: [text],
      mimeType: 'text/plain',
      targetLanguageCode: targetLanguage,
      ...(sourceLanguage && { sourceLanguageCode: sourceLanguage }),
    };

    // Run request
    const [response] = await translationClient.translateText(request);

    if (!response.translations || response.translations.length === 0) {
      throw new HttpError(500, 'Invalid response from Google Translate API');
    }

    const translation = response.translations[0];
    
    return {
      translatedText: translation.translatedText || '',
      detectedSourceLanguage: (translation as any).detectedSourceLanguage || undefined,
    };
  } catch (error) {
    console.error('Translation error:', error);
    
    if (error instanceof HttpError) {
      throw error;
    }
    
    throw new HttpError(500, 'Translation service temporarily unavailable');
  }
};