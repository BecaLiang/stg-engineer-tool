import React, { useCallback, useState, useEffect } from "react";
import { useAction, useQuery } from "wasp/client/operations";
import { createFile, deleteFile, getDownloadFileSignedURL } from "wasp/client/operations";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Label } from "../../../ui/label";
import { Badge } from "../../../ui/badge";
import { Upload, X, FileText, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import ImageViewer from "./ImageViewer";

interface FileUploadProps {
  label: string;
  accept?: string;
  maxSize?: number; // in MB
  multiple?: boolean;
  files: any[];
  onFilesChange: (files: any[]) => void;
  description?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({
  label,
  accept = "image/*",
  maxSize = 200,
  multiple = true,
  files,
  onFilesChange,
  description = "Limit 200MB per file • JPG, JPEG, PNG",
}) => {
  const { t } = useTranslation();
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [deletingFiles, setDeletingFiles] = useState<Set<string>>(new Set());
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const createFileAction = useAction(createFile);
  const deleteFileAction = useAction(deleteFile);
  const getDownloadUrlAction = useAction(getDownloadFileSignedURL);

  // Load image URLs when files change
  useEffect(() => {
    const loadImageUrls = async () => {
      if (!files || files.length === 0) return;

      const imageFiles = files.filter(file => 
        file.type && file.type.startsWith('image/') && file.key && !imageUrls[file.key]
      );

      if (imageFiles.length === 0) return;

      const urlPromises = imageFiles.map(async (file) => {
        try {
          const downloadURL = await getDownloadUrlAction({ key: file.key });
          if (downloadURL) {
            setImageUrls(prev => ({
              ...prev,
              [file.key]: downloadURL
            }));
          }
        } catch (error) {
          console.error('Failed to load image URL for file:', file.name, error);
        }
      });

      await Promise.all(urlPromises);
    };

    loadImageUrls();
  }, [files]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      
      const droppedFiles = Array.from(e.dataTransfer.files);
      await handleFiles(droppedFiles);
    },
    [files, onFilesChange]
  );

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(e.target.files || []);
      await handleFiles(selectedFiles);
      // Reset input value to allow selecting the same file again
      e.target.value = '';
    },
    [files, onFilesChange]
  );

  const handleFiles = async (newFiles: File[]) => {
    setIsUploading(true);
    
    try {
      const validFiles = newFiles.filter(file => {
        // Check file size
        if (file.size > maxSize * 1024 * 1024) {
          toast.error(t('CreateEQ.fileUpload.fileTooLarge', { fileName: file.name, maxSize }));
          return false;
        }
        
        // Check file type if accept is specified
        if (accept && accept !== "*/*") {
          const acceptedTypes = accept.split(',').map(type => type.trim());
          const isAccepted = acceptedTypes.some(type => {
            if (type.startsWith('.')) {
              return file.name.toLowerCase().endsWith(type.toLowerCase());
            } else if (type.includes('/*')) {
              return file.type.startsWith(type.split('/')[0]);
            } else {
              return file.type === type;
            }
          });
          
          if (!isAccepted) {
            toast.error(t('CreateEQ.fileUpload.fileTypeNotAccepted', { fileName: file.name }));
            return false;
          }
        }
        
        return true;
      });

      if (validFiles.length === 0) {
        setIsUploading(false);
        return;
      }

      // Upload files to server
      const uploadedFiles = [];
      for (const file of validFiles) {
        try {
          const fileRecord = await createFileAction({
            name: file.name,
            fileType: file.type,
          });

          // Upload file to S3 using the signed URL
          const uploadResponse = await fetch(fileRecord.uploadUrl, {
            method: 'PUT',
            body: file,
            headers: {
              'Content-Type': file.type,
            },
          });

          if (uploadResponse.ok) {
            uploadedFiles.push(fileRecord);
          } else {
            toast.error(t('CreateEQ.fileUpload.uploadFailedSingle', { fileName: file.name }));
          }
        } catch (error) {
          console.error('Error uploading file:', error);
          toast.error(t('CreateEQ.fileUpload.uploadFailedSingle', { fileName: file.name }));
        }
      }

      if (uploadedFiles.length > 0) {
        const newFileList = multiple ? [...files, ...uploadedFiles] : uploadedFiles;
        onFilesChange(newFileList);
        toast.success(t('CreateEQ.fileUpload.uploadSuccess', { count: uploadedFiles.length }));
      }
    } catch (error) {
      console.error('Error handling files:', error);
      toast.error(t('CreateEQ.fileUpload.uploadFailed'));
    } finally {
      setIsUploading(false);
    }
  };

  const removeFile = async (fileId: string) => {
    // Add file to deleting state
    setDeletingFiles(prev => new Set(prev).add(fileId));
    
    try {
      // Delete file from server
      await deleteFileAction({ id: fileId });
      
      // Remove file from local state
      const updatedFiles = files.filter(file => file.id !== fileId);
      onFilesChange(updatedFiles);
      
      toast.success(t('CreateEQ.fileUpload.deleteSuccess'));
    } catch (error) {
      console.error('Error deleting file:', error);
      toast.error(t('CreateEQ.fileUpload.deleteFailed'));
    } finally {
      // Remove file from deleting state
      setDeletingFiles(prev => {
        const newSet = new Set(prev);
        newSet.delete(fileId);
        return newSet;
      });
    }
  };

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) {
      return <ImageIcon className="h-4 w-4" />;
    }
    return <FileText className="h-4 w-4" />;
  };

  const handleImageClick = (fileIndex: number) => {
    const imageFiles = files.filter(file => file.type && file.type.startsWith('image/'));
    const imageFileIndex = files
      .slice(0, fileIndex + 1)
      .filter(file => file.type && file.type.startsWith('image/'))
      .length - 1;
    
    setSelectedImageIndex(imageFileIndex);
    setImageViewerOpen(true);
  };

  const getImagePreview = (file: any, fileIndex: number) => {
    if (file.type && file.type.startsWith('image/') && file.key && imageUrls[file.key]) {
      return (
        <img
          src={imageUrls[file.key]}
          alt={file.name}
          className="w-16 h-16 object-cover rounded-md border cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => handleImageClick(fileIndex)}
          onError={(e) => {
            // Fallback to icon if image fails to load
            e.currentTarget.style.display = 'none';
          }}
        />
      );
    }
    return null;
  };

  // Get only image files for the ImageViewer
  const imageFiles = files.filter(file => file.type && file.type.startsWith('image/'));

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      
      {/* Upload Area */}
      <Card
        className={`border-2 border-dashed transition-colors ${
          isDragOver
            ? 'border-primary bg-primary/5'
            : 'border-muted-foreground/25 hover:border-muted-foreground/50'
        }`}
      >
        <CardContent
          className="p-6 text-center"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="space-y-4">
            <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
            
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                {files.length === 0 ? t('CreateEQ.fileUpload.noFileChosen') : `${t('CreateEQ.fileUpload.fileCount', { count: files.length })} ${t('CreateEQ.fileUpload.filesSelected')}`}
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                {t('CreateEQ.fileUpload.dragAndDrop')}
              </p>
              <p className="text-xs text-muted-foreground mb-4">
                {description}
              </p>
              
              <div className="relative">
                <input
                  type="file"
                  accept={accept}
                  multiple={multiple}
                  onChange={handleFileSelect}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  disabled={isUploading}
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={isUploading}
                  className="pointer-events-none"
                >
                  {isUploading ? t('CreateEQ.fileUpload.uploading') : t('CreateEQ.fileUpload.chooseFiles')}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={file.id}
              className="flex items-center justify-between p-3 bg-muted rounded-md"
            >
              <div className="flex items-center gap-3">
                {getImagePreview(file, index) || getFileIcon(file.type)}
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium">{file.name}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {file.type}
                    </Badge>
                    {file.size && (
                      <span className="text-xs text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} {t('CreateEQ.fileUpload.megabytes')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => removeFile(file.id)}
                disabled={deletingFiles.has(file.id)}
                className="h-8 w-8 p-0 shrink-0"
              >
                {deletingFiles.has(file.id) ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <X className="h-4 w-4" />
                )}
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Image Viewer Modal */}
      <ImageViewer
        isOpen={imageViewerOpen}
        images={imageFiles}
        currentIndex={selectedImageIndex}
        imageUrls={imageUrls}
        onClose={() => setImageViewerOpen(false)}
      />
    </div>
  );
};

export default FileUpload; 