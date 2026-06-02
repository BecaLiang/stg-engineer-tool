import React, { useRef, useState } from 'react';
import { Button } from '../../../ui/button';
import { Card, CardContent } from '../../../ui/card';
import { Image, Upload, X, Eye, EyeOff } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from '../../../hooks/use-toast';
import { createWorker } from 'tesseract.js';

interface ImageTranslatorProps {
  onImageTextExtracted: (text: string) => void;
}

const ImageTranslator: React.FC<ImageTranslatorProps> = ({
  onImageTextExtracted,
}) => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedText, setExtractedText] = useState<string>('');
  const [showPreview, setShowPreview] = useState(true);
  const [ocrProgress, setOcrProgress] = useState<number>(0);

  const handleImageSelect = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/webp'];
    
    if (!allowedTypes.includes(file.type)) {
      toast({
        title: t('Translator.image.unsupportedImageType'),
        description: t('Translator.image.unsupportedImageDescription'),
        variant: "destructive",
      });
      return;
    }

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: t('Translator.image.imageTooLarge'),
        description: t('Translator.image.imageSizeLimit'),
        variant: "destructive",
      });
      return;
    }

    setUploadedImage(file);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    setIsProcessing(true);
    setOcrProgress(0);

    try {
      // Extract text from image using Tesseract.js OCR
      const text = await extractTextFromImage(file);
      setExtractedText(text);
      onImageTextExtracted(text);
      
      toast({
        title: t('Translator.image.imageProcessed'),
        description: t('Translator.image.imageTextExtractedSuccess'),
      });
    } catch (error) {
      console.error('Error processing image:', error);
      toast({
        title: t('Translator.image.imageProcessingFailed'),
        description: error instanceof Error ? error.message : t('Translator.image.imageExtractionFailed'),
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setOcrProgress(0);
    }
  };

  const extractTextFromImage = async (file: File): Promise<string> => {
    try {
      const worker = await createWorker('eng', 1, {
        logger: m => {
          if (m.status === 'recognizing text') {
            setOcrProgress(Math.round(m.progress * 100));
          }
        }
      });

      const { data: { text } } = await worker.recognize(file);
      await worker.terminate();

      return text.trim() || `${t('Translator.image.noTextDetected')}: ${file.name}. ${t('Translator.image.noTextDetectedDescription')}`;
    } catch (error) {
      throw new Error(`${t('Translator.image.ocrProcessingFailed')}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleRemoveImage = () => {
    setUploadedImage(null);
    setImagePreview('');
    setExtractedText('');
    setOcrProgress(0);
    onImageTextExtracted('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="hidden"
      />
      
      {!uploadedImage ? (
        <Card 
          className="border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors cursor-pointer"
          onClick={handleImageSelect}
        >
          <CardContent className="p-8 text-center">
            <Image className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t('Translator.image.uploadImage')}</h3>
            <p className="text-muted-foreground mb-4">
              {t('Translator.image.clickToUploadImage')}
            </p>
            <p className="text-sm text-muted-foreground">
              {t('Translator.image.supportedImageFormats')}
            </p>
            <Button className="mt-4">
              <Upload className="h-4 w-4 mr-2" />
              {t('Translator.image.chooseImage')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Image className="h-8 w-8 text-green-500" />
                <div>
                  <h3 className="font-medium">{uploadedImage.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {formatFileSize(uploadedImage.size)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPreview(!showPreview)}
                >
                  {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleRemoveImage}
                  disabled={isProcessing}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            {showPreview && imagePreview && (
              <div className="mb-4">
                <img
                  src={imagePreview}
                  alt={t('Translator.image.uploadedImage')}
                  className="max-w-full max-h-[300px] rounded-lg mx-auto object-contain border"
                />
              </div>
            )}
            
            {isProcessing && (
              <div className="text-center py-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground mb-2">
                  {t('Translator.image.processingImage')}
                </p>
                {ocrProgress > 0 && (
                  <div className="w-full bg-muted rounded-full h-2 mb-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${ocrProgress}%` }}
                    ></div>
                  </div>
                )}
                <p className="text-xs text-muted-foreground">
                  {t('Translator.image.ocrProgress')}: {ocrProgress}%
                </p>
              </div>
            )}
            
            {extractedText && !isProcessing && (
              <div className="mt-4">
                <label className="text-sm font-medium text-muted-foreground mb-2 block">
                  {t('Translator.image.extractedTextPreview')}
                </label>
                <div className="bg-muted/50 rounded-lg p-4 max-h-[200px] overflow-y-auto">
                  <p className="text-sm whitespace-pre-wrap">{extractedText}</p>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" onClick={handleImageSelect}>
                    <Upload className="h-4 w-4 mr-2" />
                    {t('Translator.image.uploadAnotherImage')}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
      
      <div className="text-xs text-muted-foreground bg-muted/30 p-3 rounded-lg">
        <p className="font-medium mb-1">{t('Translator.image.ocrProcessing')}</p>
        <ul className="space-y-1">
          <li>• {t('Translator.image.ocrDescription')}</li>
          <li>• {t('Translator.image.ocrAccuracy')}</li>
          <li>• {t('Translator.image.ocrLanguages')}</li>
          <li>• {t('Translator.image.ocrTips')}</li>
        </ul>
      </div>
    </div>
  );
};

export default ImageTranslator; 