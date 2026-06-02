import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../../../ui/button";
import { Upload, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { routes } from "wasp/client/router";

interface FileUploadButtonProps {
  disabled?: boolean;
  selectedItems?: string[];
}

const FileUploadButton: React.FC<FileUploadButtonProps> = ({ 
  disabled = false, 
  selectedItems = [] 
}) => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const navigate = useNavigate();

  // Determine button behavior based on selection
  const selectedCount = selectedItems.length;
  const shouldHideButton = selectedCount > 1;
  const isReplaceMode = selectedCount === 1;
  const buttonText = isReplaceMode ? t('EQ.upload.replace') : t('EQ.upload.uploadFile');

  // Don't render the button if multiple items are selected
  if (shouldHideButton) {
    return null;
  }

  // Get FastAPI URL from environment or use default
  const getFastApiUrl = () => {
    return import.meta.env.REACT_APP_FASTAPI_URL || 'http://localhost:8000';
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file exists and has a name
    if (!file.name) {
      toast.error(t('EQ.upload.invalidFileType'));
      return;
    }

    // Validate file type
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith('.xlsx') && !fileName.endsWith('.xls')) {
      toast.error(t('EQ.upload.invalidFileType'));
      return;
    }

    // Validate file size (e.g., max 10MB)
    const maxSizeInBytes = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSizeInBytes) {
      toast.error(t('EQ.upload.fileTooLarge'));
      return;
    }

    // Validate file is not empty
    if (file.size === 0) {
      toast.error(t('EQ.upload.invalidFileType'));
      return;
    }

    setIsUploading(true);

    try {
      // Prepare form data for FastAPI
      const formData = new FormData();
      formData.append('file', file);

      // Get FastAPI URL
      const fastApiUrl = getFastApiUrl();
      
      // Determine which endpoint to use based on mode
      let endpoint;
      let successMessage;
      
      if (isReplaceMode && selectedItems.length === 1) {
        // Use replace endpoint with the selected EQ ID
        const selectedEqId = selectedItems[0];
        endpoint = `${fastApiUrl}/excel/replace/${selectedEqId}`;
        successMessage = t('EQ.upload.replaceSuccess', { 
          fileName: file.name,
          questionsCount: 0 // Will be updated below
        });
      } else {
        // Use regular populate endpoint
        endpoint = `${fastApiUrl}/excel/populate`;
        successMessage = t('EQ.upload.success', { 
          fileName: file.name,
          questionsCount: 0 // Will be updated below
        });
      }

      // Call FastAPI endpoint
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(errorData.detail || 'Failed to process Excel file');
      }

      const result = await response.json();
      
      if (result.eq_id) {
        // Update success message with actual question count
        const finalSuccessMessage = isReplaceMode 
          ? t('EQ.upload.replaceSuccess', { 
              fileName: file.name,
              questionsCount: result.questions_count || 0
            })
          : t('EQ.upload.success', { 
              fileName: file.name,
              questionsCount: result.questions_count || 0
            });
        
        toast.success(finalSuccessMessage);
        
        // Redirect to edit page with the EQ ID
        const editUrl = routes.EditEQRoute.build({ 
          params: { eqId: result.eq_id } 
        });
        navigate(editUrl);
      } else {
        throw new Error('No EQ ID returned from server');
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      
      // Handle different error types
      let errorMessage = isReplaceMode ? t('EQ.upload.replaceError') : t('EQ.upload.generalError');
      
      if (error.message) {
        if (error.message.includes('Invalid file type') || error.message.includes('File name is required') || error.message.includes('No file provided')) {
          errorMessage = t('EQ.upload.invalidFileType');
        } else if (error.message.includes('not match any supported template')) {
          errorMessage = t('EQ.upload.unsupportedTemplate');
        } else if (error.message.includes('Failed to connect') || error.name === 'TypeError') {
          errorMessage = t('EQ.upload.connectionError');
        } else if (error.message.includes('too large')) {
          errorMessage = t('EQ.upload.fileTooLarge');
        } else {
          errorMessage = error.message;
        }
      }
      
      toast.error(errorMessage);
    } finally {
      setIsUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".xlsx,.xls"
        style={{ display: 'none' }}
      />
      
      <Button
        onClick={handleFileSelect}
        disabled={disabled || isUploading}
        className="bg-blue-600 hover:bg-blue-700 text-white"
      >
        {isUploading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {t('EQ.upload.processing')}
          </>
        ) : (
          <>
            <Upload className="mr-2 h-4 w-4" />
            {buttonText}
          </>
        )}
      </Button>
    </>
  );
};

export default FileUploadButton; 