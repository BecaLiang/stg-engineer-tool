import { useState, useEffect } from "react";
import { Badge } from "../../../ui/badge";
import { Button } from "../../../ui/button";
import { Paperclip, Languages, RotateCcw } from "lucide-react";
import { getDownloadFileSignedURL, translateText } from "wasp/client/operations";
import { useTranslation } from "react-i18next";
import ImageViewer from "./ImageViewer";

interface ImageSectionProps {
  label: string;
  text: string | null;
  images: any[];
}

export default function ImageSection({ label, text, images }: ImageSectionProps) {
  const { t, i18n } = useTranslation();
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [imageViewer, setImageViewer] = useState({
    isOpen: false,
    currentIndex: 0,
  });
  
  // Translation state
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);

  // Language mapping for Google Translate API
  const getLanguageCode = (lang: string) => {
    const langMapping: Record<string, string> = {
      'en': 'en',
      'zh': 'zh',
      'th': 'th',
      'de': 'de',
    };
    return langMapping[lang] || 'en';
  };

  // Load image URLs when component mounts or images change
  useEffect(() => {
    const loadImageUrls = async () => {
      if (!images || images.length === 0) return;

      const urlPromises = images
        .filter(image => image?.key && !imageUrls[image.key])
        .map(image =>
          getDownloadFileSignedURL({ key: image.key })
            .then(downloadURL => {
              if (downloadURL) {
                setImageUrls(prev => ({
                  ...prev,
                  [image.key]: downloadURL
                }));
              }
            })
            .catch(error => console.error('Failed to load image URL:', error))
        );

      await Promise.all(urlPromises);
    };

    loadImageUrls();
  }, [images]);

  const handleTranslate = async () => {
    if (!text || text.trim() === '' || text === t('FAQ.images.noContent')) {
      return;
    }

    setIsTranslating(true);
    setTranslationError(null);

    try {
      const targetLanguage = getLanguageCode(i18n.language);
      const result = await translateText({
        text: text,
        targetLanguage: targetLanguage,
      });

      setTranslatedText(result.translatedText);
      setShowTranslation(true);
    } catch (error) {
      console.error('Translation failed:', error);
      setTranslationError(t('FAQ.translation.translationFailed'));
    } finally {
      setIsTranslating(false);
    }
  };

  const toggleTranslation = () => {
    if (translatedText) {
      setShowTranslation(!showTranslation);
    } else {
      handleTranslate();
    }
  };

  const resetTranslation = () => {
    setTranslatedText(null);
    setShowTranslation(false);
    setTranslationError(null);
  };

  const openImageViewer = (startIndex: number = 0) => {
    setImageViewer({
      isOpen: true,
      currentIndex: startIndex,
    });
  };

  const closeImageViewer = () => {
    setImageViewer({
      isOpen: false,
      currentIndex: 0,
    });
  };

  const renderImageThumbnails = () => {
    if (!images || images.length === 0) return null;

    return (
      <div className="flex flex-wrap gap-1 mt-1">
        {images.map((image, index) => (
          <div key={image.id} className="relative group">
            {imageUrls[image.key] ? (
              <img
                src={imageUrls[image.key]}
                alt={image.name}
                className="w-12 h-12 object-cover rounded border cursor-pointer hover:border-primary transition-colors"
                onClick={() => openImageViewer(index)}
                title={`${t('FAQ.images.clickToView')} ${image.name}`}
              />
            ) : (
              <div className="w-12 h-12 bg-muted rounded border flex items-center justify-center">
                <Paperclip className="h-4 w-4 text-muted-foreground" />
              </div>
            )}
            <div className="absolute -top-1 -right-1 bg-background border rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {index + 1}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const hasTextToTranslate = text && text.trim() !== '' && text !== t('FAQ.images.noContent');
  const currentLanguage = i18n.language;

  return (
    <>
      <div className="flex flex-col gap-2 py-2">
        <div className="flex items-start gap-2">
          <span className="w-20 font-medium text-sm text-muted-foreground shrink-0">
            {label}:
          </span>
          <div className="flex-1">
            <div className="flex items-start justify-between gap-2">
              <span className="text-sm flex-1">
                {showTranslation && translatedText ? translatedText : (text || t('FAQ.images.noContent'))}
              </span>
              
              {hasTextToTranslate && (
                <div className="flex items-center gap-1 shrink-0">
                  {translationError && (
                    <span className="text-xs text-red-500 mr-2">
                      {translationError}
                    </span>
                  )}
                  
                  {translatedText && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={resetTranslation}
                      className="h-6 px-2 text-xs"
                      title={t('FAQ.images.resetTranslation')}
                    >
                      <RotateCcw className="h-3 w-3" />
                    </Button>
                  )}
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleTranslation}
                    disabled={isTranslating}
                    className="h-6 px-2 text-xs flex items-center gap-1"
                    title={translatedText 
                      ? (showTranslation 
                          ? t('FAQ.translation.showOriginal') 
                          : t('FAQ.translation.showTranslation'))
                      : `${t('FAQ.translation.translateTo')} ${currentLanguage.toUpperCase()}`
                    }
                  >
                    <Languages className="h-3 w-3" />
                    {isTranslating 
                      ? t('FAQ.translation.translating')
                      : translatedText 
                        ? (showTranslation 
                            ? t('FAQ.translation.showOriginal')
                            : t('FAQ.translation.showTranslation'))
                        : currentLanguage.toUpperCase()
                    }
                  </Button>
                  
                  {translationError && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleTranslate}
                      className="h-6 px-2 text-xs text-red-500 hover:text-red-600"
                    >
                      {t('FAQ.translation.tryAgain')}
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        {renderImageThumbnails()}
      </div>

      {/* Image Viewer Modal */}
      <ImageViewer
        isOpen={imageViewer.isOpen}
        images={images}
        currentIndex={imageViewer.currentIndex}
        imageUrls={imageUrls}
        onClose={closeImageViewer}
      />
    </>
  );
} 