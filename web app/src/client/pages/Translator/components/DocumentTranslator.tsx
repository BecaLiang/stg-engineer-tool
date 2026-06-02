import React, { useRef, useState } from 'react';
import { Button } from '../../../ui/button';
import { Card, CardContent } from '../../../ui/card';
import { FileText, Upload, X, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { toast } from '../../../hooks/use-toast';
import { extractTextFromDocument, getSupportedDocumentTypes, isDocumentTypeSupported } from './utils/documentParser';

interface DocumentTranslatorProps {
  onDocumentExtracted: (text: string) => void;
}

const DocumentTranslator: React.FC<DocumentTranslatorProps> = ({
  onDocumentExtracted,
}) => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedText, setExtractedText] = useState<string>('');

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type using the utility
    if (!isDocumentTypeSupported(file.type, file.name)) {
      toast({
        title: t('Translator.document.unsupportedFileType'),
        description: t('Translator.document.unsupportedFileDescription'),
        variant: "destructive",
      });
      return;
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: t('Translator.document.fileTooLarge'),
        description: t('Translator.document.fileSizeLimit'),
        variant: "destructive",
      });
      return;
    }

    setUploadedFile(file);
    setIsProcessing(true);

    try {
      // Extract text from document using the utility
      const text = await extractTextFromDocument(file);
      setExtractedText(text);
      onDocumentExtracted(text);
      
      toast({
        title: t('Translator.document.documentProcessed'),
        description: t('Translator.document.textExtractedSuccess'),
      });
    } catch (error) {
      console.error('Error processing document:', error);
      toast({
        title: t('Translator.document.processingFailed'),
        description: error instanceof Error ? error.message : t('Translator.document.extractionFailed'),
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemoveFile = () => {
    setUploadedFile(null);
    setExtractedText('');
    onDocumentExtracted('');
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

  const getFileTypeDescription = () => {
    return t('Translator.document.supportedFormats');
  };

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.txt,.rtf"
        onChange={handleFileChange}
        className="hidden"
      />
      
      {!uploadedFile ? (
        <Card 
          className="border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors cursor-pointer"
          onClick={handleFileSelect}
        >
          <CardContent className="p-8 text-center">
            <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t('Translator.document.uploadDocument')}</h3>
            <p className="text-muted-foreground mb-4">
              {t('Translator.document.clickToUpload')}
            </p>
            <p className="text-sm text-muted-foreground">
              {getFileTypeDescription()}
            </p>
            <Button className="mt-4">
              <Upload className="h-4 w-4 mr-2" />
              {t('Translator.document.chooseFile')}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <FileText className="h-8 w-8 text-blue-500" />
                <div>
                  <h3 className="font-medium">{uploadedFile.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {formatFileSize(uploadedFile.size)} • {uploadedFile.type}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRemoveFile}
                disabled={isProcessing}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            {isProcessing && (
              <div className="text-center py-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">{t('Translator.document.processingDocument')}</p>
              </div>
            )}
            
            {extractedText && !isProcessing && (
              <div className="mt-4">
                <label className="text-sm font-medium text-muted-foreground mb-2 block">
                  {t('Translator.document.extractedTextPreview')}
                </label>
                <div className="bg-muted/50 rounded-lg p-4 max-h-[200px] overflow-y-auto">
                  <p className="text-sm whitespace-pre-wrap">{extractedText.substring(0, 500)}
                    {extractedText.length > 500 && '...'}
                  </p>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" onClick={handleFileSelect}>
                    <Upload className="h-4 w-4 mr-2" />
                    {t('Translator.document.uploadAnother')}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
      
      <div className="text-xs text-muted-foreground bg-muted/30 p-3 rounded-lg">
        <p className="font-medium mb-1">{t('Translator.document.documentProcessing')}</p>
        <ul className="space-y-1">
          <li>• {t('Translator.document.pdfExtraction')}</li>
          <li>• {t('Translator.document.docxExtraction')}</li>
          <li>• {t('Translator.document.txtExtraction')}</li>
          <li>• {t('Translator.document.rtfExtraction')}</li>
          <li>• {t('Translator.document.ocrNote')}</li>
        </ul>
      </div>
    </div>
  );
};

export default DocumentTranslator; 