import React, { useState } from "react";
import { Button } from "../../../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../ui/dialog";
import { ZoomIn, ZoomOut, RotateCw, Download, Paperclip } from "lucide-react";

interface ImageViewerProps {
  isOpen: boolean;
  images: any[];
  currentIndex: number;
  imageUrls: Record<string, string>;
  onClose: () => void;
}

export default function ImageViewer({
  isOpen,
  images,
  currentIndex,
  imageUrls,
  onClose,
}: ImageViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [localCurrentIndex, setLocalCurrentIndex] = useState(currentIndex);

  // Reset zoom and rotation when opening or changing images
  React.useEffect(() => {
    setZoom(1);
    setRotation(0);
    setLocalCurrentIndex(currentIndex);
  }, [isOpen, currentIndex]);

  const navigateImage = (direction: 'prev' | 'next') => {
    setLocalCurrentIndex(prev => 
      direction === 'next' 
        ? (prev + 1) % images.length
        : (prev - 1 + images.length) % images.length
    );
    setZoom(1);
    setRotation(0);
  };

  const zoomImage = (direction: 'in' | 'out') => {
    setZoom(prev => 
      direction === 'in' 
        ? Math.min(prev * 1.2, 3)
        : Math.max(prev / 1.2, 0.5)
    );
  };

  const rotateImage = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const downloadImage = async (image: any) => {
    if (imageUrls[image.key]) {
      const link = document.createElement('a');
      link.href = imageUrls[image.key];
      link.download = image.name || 'image';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const currentImage = images[localCurrentIndex];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle>
            {currentImage?.name} ({localCurrentIndex + 1} of {images.length})
          </DialogTitle>
        </DialogHeader>
        
        {currentImage && (
          <div className="flex flex-col h-full">
            {/* Image Controls */}
            <div className="flex items-center justify-between px-6 pb-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => zoomImage('out')}
                  disabled={zoom <= 0.5}
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <span className="text-sm font-medium">
                  {Math.round(zoom * 100)}%
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => zoomImage('in')}
                  disabled={zoom >= 3}
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={rotateImage}
                >
                  <RotateCw className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => downloadImage(currentImage)}
                >
                  <Download className="h-4 w-4" />
                </Button>
              </div>

              {images.length > 1 && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateImage('prev')}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigateImage('next')}
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>

            {/* Image Display */}
            <div className="relative flex-1 overflow-auto bg-muted/20">
              {imageUrls[currentImage.key] ? (
                <div className="flex items-center justify-center h-full">
                  <img
                    src={imageUrls[currentImage.key]}
                    alt={currentImage.name}
                    className="max-w-full max-h-full object-contain transition-transform duration-200"
                    style={{
                      transform: `scale(${zoom}) rotate(${rotation}deg)`,
                    }}
                  />
                </div>
              ) : (
                <div className="flex items-center justify-center h-96">
                  <div className="text-center">
                    <Paperclip className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">Loading image...</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
} 