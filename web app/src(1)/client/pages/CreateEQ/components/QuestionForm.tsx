import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Label } from "../../../ui/label";
import { Textarea } from "../../../ui/textarea";
import { Button } from "../../../ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs";
import {
  X,
  Sparkles,
  Search,
  Download,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import {
  refineDescription,
  getSimilarQuestions,
  getDownloadFileSignedURL,
} from "wasp/client/operations";
import { toast } from "sonner";
import FileUpload from "./FileUpload";
import { Question } from "../types";
import ImageViewer from "./ImageViewer";

interface QuestionFormProps {
  question: Question;
  customerName: string;
  onQuestionChange: (
    questionId: string,
    field: string,
    value: string | any[]
  ) => void;
  onRemoveQuestion: (questionId: string) => void;
  isRemovable: boolean;
}

const QuestionForm: React.FC<QuestionFormProps> = ({
  question,
  customerName,
  onQuestionChange,
  onRemoveQuestion,
  isRemovable,
}) => {
  const { t } = useTranslation();
  const [isSearching, setIsSearching] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [similarQuestions, setSimilarQuestions] = useState<any[]>([]);
  const [customerSpecifications, setCustomerSpecifications] = useState<any[]>(
    []
  );
  const [showSimilarResults, setShowSimilarResults] = useState(false);
  const [downloadingFiles, setDownloadingFiles] = useState<Set<string>>(
    new Set()
  );
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(
    new Set()
  );
  const [imageUrls, setImageUrls] = useState<Record<string, string>>({});
  const [loadingImages, setLoadingImages] = useState<Set<string>>(new Set());
  const [imageViewerOpen, setImageViewerOpen] = useState(false);
  const [selectedImages, setSelectedImages] = useState<any[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const toggleQuestionExpansion = (questionId: string) => {
    setExpandedQuestions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const loadImageUrl = async (imageKey: string) => {
    if (imageUrls[imageKey] || loadingImages.has(imageKey)) {
      return imageUrls[imageKey];
    }

    setLoadingImages((prev) => new Set(prev).add(imageKey));
    
    try {
      const downloadUrl = await getDownloadFileSignedURL({ key: imageKey });
      if (downloadUrl) {
        setImageUrls((prev) => ({
          ...prev,
          [imageKey]: downloadUrl
        }));
        return downloadUrl;
      }
    } catch (error) {
      console.error('Failed to load image URL:', error);
    } finally {
      setLoadingImages((prev) => {
        const newSet = new Set(prev);
        newSet.delete(imageKey);
        return newSet;
      });
    }
    
    return null;
  };

  const renderImagePreviews = (images: any[]) => {
    if (!images || images.length === 0) return null;
    
    return (
      <div className="flex flex-wrap gap-2 mt-2">
        {images.map((image, index) => {
          const imageKey = image.key;
          if (!imageKey) return null;

          return (
            <div key={index} className="relative">
              <ImagePreview 
                imageKey={imageKey}
                imageName={image.name || `Image ${index + 1}`}
                loadImageUrl={loadImageUrl}
                imageUrls={imageUrls}
                loadingImages={loadingImages}
                onClick={() => openImageViewer(images, index)}
              />
            </div>
          );
        })}
      </div>
    );
  };

  const ImagePreview: React.FC<{
    imageKey: string;
    imageName: string;
    loadImageUrl: (key: string) => Promise<string | null>;
    imageUrls: Record<string, string>;
    loadingImages: Set<string>;
    onClick?: () => void;
  }> = ({ imageKey, imageName, loadImageUrl, imageUrls, loadingImages, onClick }) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
      if (!imageUrls[imageKey] && !loadingImages.has(imageKey) && !imageError) {
        loadImageUrl(imageKey);
      }
    }, [imageKey, imageUrls, loadingImages, imageError, loadImageUrl]);

    if (loadingImages.has(imageKey)) {
      return (
        <div className="w-16 h-16 border rounded bg-gray-100 flex items-center justify-center">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        </div>
      );
    }

    if (imageError || !imageUrls[imageKey]) {
      return (
        <div className="w-16 h-16 border rounded bg-gray-100 flex items-center justify-center">
          <span className="text-xs text-gray-500">No preview</span>
        </div>
      );
    }

    return (
      <img
        src={imageUrls[imageKey]}
        alt={imageName}
        className={`w-16 h-16 object-cover rounded border transition-transform hover:scale-105 ${onClick ? 'cursor-pointer' : ''}`}
        onLoad={() => setImageLoaded(true)}
        onError={() => setImageError(true)}
        onClick={onClick}
        title={`${imageName} - Click to view full size`}
      />
    );
  };

  const openImageViewer = (images: any[], clickedIndex: number) => {
    // Filter out images that don't have keys or URLs
    const validImages = images.filter(img => img.key && imageUrls[img.key]);
    if (validImages.length === 0) return;
    
    // Find the index of the clicked image in the valid images array
    const validIndex = validImages.findIndex(img => img.key === images[clickedIndex]?.key);
    
    setSelectedImages(validImages);
    setSelectedImageIndex(Math.max(0, validIndex));
    setImageViewerOpen(true);
  };

  const handleSearchSimilarQuestions = async () => {
    if (!question.description.trim()) {
      toast.error(t("CreateEQ.validation.enterTextFirst"));
      return;
    }

    setIsSearching(true);
    try {
      const result = await getSimilarQuestions({
        questionId: question.id || "",
        text: question.description,
        customerName,
      });

      if (
        result &&
        typeof result === "object" &&
        "questions" in result &&
        "specifications" in result
      ) {
        const questions = Array.isArray(result.questions)
          ? result.questions
          : [];
        const specifications = Array.isArray(result.specifications)
          ? result.specifications
          : [];

        setSimilarQuestions(questions);
        setCustomerSpecifications(specifications);
        setShowSimilarResults(true);

        toast.success(
          t("CreateEQ.question.searchSuccess", {
            count: questions.length,
            specCount: specifications.length,
          })
        );
      } else {
        setSimilarQuestions([]);
        setCustomerSpecifications([]);
        setShowSimilarResults(true);
        toast.info(t("CreateEQ.question.searchNoResults"));
      }
    } catch (error) {
      console.error("Error searching similar questions:", error);
      toast.error(t("CreateEQ.question.searchFailed"));
    } finally {
      setIsSearching(false);
    }
  };

  const handleAIAnalysis = async () => {
    if (!question.description.trim()) {
      toast.error(t("CreateEQ.validation.enterTextFirst"));
      return;
    }

    setIsAnalyzing(true);
    try {
      // Extract image keys from uploaded files instead of converting to base64
      const imageKeys = [];
      if (question.descriptionImages && question.descriptionImages.length > 0) {
        for (const file of question.descriptionImages) {
          if (file.key && file.type && file.type.startsWith("image/")) {
            imageKeys.push(file.key);
          }
        }
      }

      const result = await refineDescription({
        text: question.description,
        imageKeys: imageKeys.length > 0 ? imageKeys : undefined,
      });

      if (result && result.length > 0) {
        onQuestionChange(question.id, "description", result[0]);
        toast.success(t("CreateEQ.question.aiAnalysisSuccess"));
      } else {
        toast.error(t("CreateEQ.question.aiAnalysisFailed"));
      }
    } catch (error) {
      console.error("Error analyzing description:", error);
      toast.error(t("CreateEQ.question.aiAnalysisFailed"));
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileDownload = async (specification: any) => {
    if (!specification.fileKey) {
      toast.error(t("CreateEQ.fileUpload.downloadFailed"));
      return;
    }

    const fileId = specification.id;
    setDownloadingFiles((prev) => new Set(prev).add(fileId));

    try {
      const downloadUrl = await getDownloadFileSignedURL({
        key: specification.fileKey,
      });

      if (downloadUrl) {
        // Create a temporary link and trigger download
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download =
          specification.originalFileName ||
          specification.fileName ||
          "download";
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        toast.success(t("CreateEQ.fileUpload.downloadSuccess"));
      } else {
        toast.error(t("CreateEQ.fileUpload.downloadFailed"));
      }
    } catch (error) {
      console.error("Error downloading file:", error);
      toast.error(t("CreateEQ.fileUpload.downloadFailed"));
    } finally {
      setDownloadingFiles((prev) => {
        const newSet = new Set(prev);
        newSet.delete(fileId);
        return newSet;
      });
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return t("CreateEQ.question.notAvailable");
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return t("CreateEQ.question.notAvailable");
    }
  };

  const truncateText = (text: string, maxLength: number = 100) => {
    if (!text) return t("CreateEQ.question.notAvailable");
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  return (
    <Card className="relative">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg">
          {t("CreateEQ.question.title")} {question.no}
        </CardTitle>
        {isRemovable && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onRemoveQuestion(question.id)}
            className="h-8 w-8 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Description Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={`description-${question.id}`}>
                {t("CreateEQ.question.description")}
              </Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAIAnalysis}
                disabled={isAnalyzing || !question.description.trim()}
                className="flex items-center gap-2"
              >
                <Sparkles className="h-3 w-3" />
                {isAnalyzing
                  ? t("CreateEQ.question.analyzing")
                  : t("CreateEQ.question.aiAnalysis")}
              </Button>
            </div>
            <Textarea
              id={`description-${question.id}`}
              value={question.description}
              onChange={(e) =>
                onQuestionChange(question.id, "description", e.target.value)
              }
              placeholder={t("CreateEQ.question.descriptionPlaceholder")}
              className="min-h-[100px]"
            />
          </div>

          <FileUpload
            label={t("CreateEQ.fileUpload.uploadImage")}
            accept="image/*"
            files={question.descriptionImages}
            onFilesChange={(files) =>
              onQuestionChange(question.id, "descriptionImages", files)
            }
            description={t("CreateEQ.fileUpload.limitDescription")}
          />
        </div>

        {/* Engineer Suggestion Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor={`suggestion-${question.id}`}>
              {t("CreateEQ.question.engineerSuggestion")}
            </Label>
            <Textarea
              id={`suggestion-${question.id}`}
              value={question.suggestion}
              onChange={(e) =>
                onQuestionChange(question.id, "suggestion", e.target.value)
              }
              placeholder={t("CreateEQ.question.engineerSuggestionPlaceholder")}
              className="min-h-[100px]"
            />
          </div>

          {/* Search Similar Questions Button */}
          <div className="flex justify-start">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSearchSimilarQuestions}
              disabled={isSearching || !question.description.trim()}
              className="flex items-center gap-2"
            >
              <Search className="h-3 w-3" />
              {isSearching
                ? t("CreateEQ.question.searching")
                : t("CreateEQ.question.searchSimilar")}
            </Button>
          </div>

          {/* Similar Results with Tabs */}
          {showSimilarResults && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>
                  {t("CreateEQ.question.searchSimilar")} (
                  {similarQuestions.length + customerSpecifications.length}{" "}
                  {t("CreateEQ.question.found")})
                </Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSimilarResults(false)}
                  className="h-6 w-6 p-0"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>

              {similarQuestions.length > 0 ||
              customerSpecifications.length > 0 ? (
                <div className="border rounded-md">
                  <Tabs defaultValue="questions" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger
                        value="questions"
                        className="flex items-center gap-2"
                      >
                        {t("CreateEQ.question.tabs.questions")} (
                        {similarQuestions.length})
                      </TabsTrigger>
                      <TabsTrigger
                        value="specifications"
                        className="flex items-center gap-2"
                      >
                        {t("CreateEQ.question.tabs.specifications")} (
                        {customerSpecifications.length})
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="questions" className="mt-0">
                      {similarQuestions.length > 0 ? (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[50px]"></TableHead>
                              <TableHead className="w-[80px]">
                                {t("CreateEQ.question.tableHeaders.no")}
                              </TableHead>
                              <TableHead className="w-[120px]">
                                {t("CreateEQ.question.tableHeaders.customer")}
                              </TableHead>
                              <TableHead>
                                {t(
                                  "CreateEQ.question.tableHeaders.description"
                                )}
                              </TableHead>
                              <TableHead>
                                {t("CreateEQ.question.tableHeaders.suggestion")}
                              </TableHead>
                              <TableHead>
                                {t(
                                  "CreateEQ.question.tableHeaders.customerResponse"
                                )}
                              </TableHead>
                              <TableHead className="w-[100px]">
                                {t("CreateEQ.question.tableHeaders.similarity")}
                              </TableHead>
                              <TableHead className="w-[100px]">
                                {t("CreateEQ.question.tableHeaders.date")}
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {similarQuestions.map((similarQuestion, index) => {
                              const questionId =
                                similarQuestion.id || `similar-${index}`;
                              const isExpanded =
                                expandedQuestions.has(questionId);

                              return (
                                <React.Fragment key={questionId}>
                                  <TableRow>
                                    <TableCell>
                                      <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() =>
                                          toggleQuestionExpansion(questionId)
                                        }
                                        className="h-6 w-6 p-0"
                                      >
                                        {isExpanded ? (
                                          <ChevronUp className="h-4 w-4" />
                                        ) : (
                                          <ChevronDown className="h-4 w-4" />
                                        )}
                                      </Button>
                                    </TableCell>
                                    <TableCell className="font-medium">
                                      {similarQuestion.no ||
                                        t("CreateEQ.question.notAvailable")}
                                    </TableCell>
                                    <TableCell>
                                      <div className="max-w-xs">
                                        <div className="flex items-center justify-between">
                                          <p
                                            className="text-sm"
                                            title={similarQuestion.EQ?.customerName || 'N/A'}
                                          >
                                            {truncateText(
                                              similarQuestion.EQ?.customerName || t("CreateEQ.question.notAvailable")
                                            )}
                                          </p>
                                        </div>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <div className="max-w-xs">
                                        <div className="flex items-center justify-between">
                                          <p
                                            className="text-sm"
                                            title={similarQuestion.description}
                                          >
                                            {truncateText(
                                              similarQuestion.description
                                            )}
                                          </p>
                                        </div>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <div className="max-w-xs">
                                        <div className="flex items-center justify-between">
                                          <p
                                            className="text-sm"
                                            title={similarQuestion.suggestion}
                                          >
                                            {truncateText(
                                              similarQuestion.suggestion
                                            )}
                                          </p>
                                        </div>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <div className="max-w-xs">
                                        <div className="flex items-center justify-between">
                                          <p
                                            className="text-sm"
                                            title={
                                              similarQuestion.customerResponse
                                            }
                                          >
                                            {truncateText(
                                              similarQuestion.customerResponse
                                            )}
                                          </p>
                                        </div>
                                      </div>
                                    </TableCell>
                                    <TableCell>
                                      <span className="text-sm font-medium">
                                        {similarQuestion.similarity_score
                                          ? `${(
                                              similarQuestion.similarity_score *
                                              100
                                            ).toFixed(1)}%`
                                          : t("CreateEQ.question.notAvailable")}
                                      </span>
                                    </TableCell>
                                    <TableCell>
                                      <span className="text-sm text-muted-foreground">
                                        {formatDate(similarQuestion.createdAt)}
                                      </span>
                                    </TableCell>
                                  </TableRow>

                                  {isExpanded && (
                                    <TableRow>
                                      <TableCell
                                        colSpan={8}
                                        className="bg-gray-50"
                                      >
                                        <div className="p-4 space-y-4">
                                          {/* EQ Information Section */}
                                          {similarQuestion.EQ && (
                                            <div className="mb-4 p-3 bg-blue-50 rounded-md border">
                                              <h4 className="font-semibold text-sm mb-2 text-blue-900">
                                                EQ Information
                                              </h4>
                                              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                                                <div>
                                                  <span className="font-medium">Customer:</span>
                                                  <p className="text-gray-700">{similarQuestion.EQ.customerName}</p>
                                                </div>
                                                <div>
                                                  <span className="font-medium">Engineer:</span>
                                                  <p className="text-gray-700">{similarQuestion.EQ.engineerName || 'N/A'}</p>
                                                </div>
                                                <div>
                                                  <span className="font-medium">Status:</span>
                                                  <p className="text-gray-700">{similarQuestion.EQ.status || 'N/A'}</p>
                                                </div>
                                                <div>
                                                  <span className="font-medium">File:</span>
                                                  <p className="text-gray-700" title={similarQuestion.EQ.fileName}>
                                                    {truncateText(similarQuestion.EQ.fileName, 20)}
                                                  </p>
                                                </div>
                                                {similarQuestion.EQ.baseMaterial && (
                                                  <div>
                                                    <span className="font-medium">Base Material:</span>
                                                    <p className="text-gray-700">{similarQuestion.EQ.baseMaterial}</p>
                                                  </div>
                                                )}
                                                {similarQuestion.EQ.solderMask && (
                                                  <div>
                                                    <span className="font-medium">Solder Mask:</span>
                                                    <p className="text-gray-700">{similarQuestion.EQ.solderMask}</p>
                                                  </div>
                                                )}
                                                {similarQuestion.EQ.panelSize && (
                                                  <div>
                                                    <span className="font-medium">Panel Size:</span>
                                                    <p className="text-gray-700">{similarQuestion.EQ.panelSize}</p>
                                                  </div>
                                                )}
                                                <div>
                                                  <span className="font-medium">Created:</span>
                                                  <p className="text-gray-700">{formatDate(similarQuestion.EQ.createdAt)}</p>
                                                </div>
                                              </div>
                                              {(similarQuestion.EQ.customerPN?.length > 0 || 
                                                similarQuestion.EQ.factoryPN?.length > 0 || 
                                                similarQuestion.EQ.stgPN?.length > 0) && (
                                                <div className="mt-2 pt-2 border-t border-blue-200">
                                                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                                    {similarQuestion.EQ.customerPN?.length > 0 && (
                                                      <div>
                                                        <span className="font-medium text-xs">Customer PN:</span>
                                                        <p className="text-xs text-gray-700">{similarQuestion.EQ.customerPN.join(', ')}</p>
                                                      </div>
                                                    )}
                                                    {similarQuestion.EQ.factoryPN?.length > 0 && (
                                                      <div>
                                                        <span className="font-medium text-xs">Factory PN:</span>
                                                        <p className="text-xs text-gray-700">{similarQuestion.EQ.factoryPN.join(', ')}</p>
                                                      </div>
                                                    )}
                                                    {similarQuestion.EQ.stgPN?.length > 0 && (
                                                      <div>
                                                        <span className="font-medium text-xs">STG PN:</span>
                                                        <p className="text-xs text-gray-700">{similarQuestion.EQ.stgPN.join(', ')}</p>
                                                      </div>
                                                    )}
                                                  </div>
                                                </div>
                                              )}
                                            </div>
                                          )}

                                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            {/* Full Description */}
                                            <div className="space-y-2">
                                              <div className="flex items-center justify-between">
                                                <h4 className="font-semibold text-sm">
                                                  {t(
                                                    "CreateEQ.question.tableHeaders.description"
                                                  )}
                                                </h4>
                                              </div>
                                              <p className="text-sm whitespace-pre-wrap">
                                                {similarQuestion.description ||
                                                  t(
                                                    "CreateEQ.question.notAvailable"
                                                  )}
                                              </p>
                                              {renderImagePreviews(
                                                similarQuestion.descriptionImages
                                              )}
                                            </div>

                                            {/* Full Suggestion */}
                                            <div className="space-y-2">
                                              <div className="flex items-center justify-between">
                                                <h4 className="font-semibold text-sm">
                                                  {t(
                                                    "CreateEQ.question.tableHeaders.suggestion"
                                                  )}
                                                </h4>
                                              </div>
                                              <p className="text-sm whitespace-pre-wrap">
                                                {similarQuestion.suggestion ||
                                                  t(
                                                    "CreateEQ.question.notAvailable"
                                                  )}
                                              </p>
                                              {renderImagePreviews(
                                                similarQuestion.suggestionImages
                                              )}
                                            </div>

                                            {/* Full Customer Response */}
                                            <div className="space-y-2">
                                              <h4 className="font-semibold text-sm">
                                                {t(
                                                  "CreateEQ.question.tableHeaders.customerResponse"
                                                )}
                                              </h4>
                                              <p className="text-sm whitespace-pre-wrap">
                                                {similarQuestion.customerResponse ||
                                                  t(
                                                    "CreateEQ.question.notAvailable"
                                                  )}
                                              </p>
                                              {renderImagePreviews(
                                                similarQuestion.customerResponseImages
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                      </TableCell>
                                    </TableRow>
                                  )}
                                </React.Fragment>
                              );
                            })}
                          </TableBody>
                        </Table>
                      ) : (
                        <div className="text-center py-4 text-muted-foreground">
                          {t("CreateEQ.question.noSimilarFound")}
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="specifications" className="mt-0">
                      {customerSpecifications.length > 0 ? (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>
                                {t("CreateEQ.question.tableHeaders.customer")}
                              </TableHead>
                              <TableHead>
                                {t("CreateEQ.question.tableHeaders.fileName")}
                              </TableHead>
                              <TableHead>
                                {t("CreateEQ.question.tableHeaders.content")}
                              </TableHead>
                              <TableHead className="w-[80px]">
                                {t("CreateEQ.question.tableHeaders.page")}
                              </TableHead>
                              <TableHead className="w-[100px]">
                                {t("CreateEQ.question.tableHeaders.similarity")}
                              </TableHead>
                              <TableHead className="w-[100px]">
                                {t("CreateEQ.question.tableHeaders.date")}
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {customerSpecifications.map(
                              (specification, index) => (
                                <TableRow key={specification.id || index}>
                                  <TableCell className="font-medium">
                                    {specification.customerName ||
                                      t("CreateEQ.question.notAvailable")}
                                  </TableCell>
                                  <TableCell>
                                    <div className="max-w-xs">
                                      {specification.fileKey ? (
                                        <Button
                                          variant="link"
                                          className="p-0 h-auto text-sm text-blue-600 hover:text-blue-800 underline"
                                          onClick={() =>
                                            handleFileDownload(specification)
                                          }
                                          disabled={downloadingFiles.has(
                                            specification.id
                                          )}
                                          title={
                                            specification.originalFileName ||
                                            specification.fileName
                                          }
                                        >
                                          <div className="flex items-center gap-1">
                                            {downloadingFiles.has(
                                              specification.id
                                            ) ? (
                                              <div className="animate-spin h-3 w-3 border border-current border-t-transparent rounded-full" />
                                            ) : (
                                              <Download className="h-3 w-3" />
                                            )}
                                            <span className="truncate">
                                              {truncateText(
                                                specification.fileName,
                                                30
                                              )}
                                            </span>
                                          </div>
                                        </Button>
                                      ) : (
                                        <p
                                          className="text-sm"
                                          title={specification.fileName}
                                        >
                                          {truncateText(
                                            specification.fileName,
                                            30
                                          )}
                                        </p>
                                      )}
                                    </div>
                                  </TableCell>
                                  <TableCell>
                                    <div className="max-w-xs">
                                      <p
                                        className="text-sm"
                                        title={specification.content}
                                      >
                                        {truncateText(specification.content)}
                                      </p>
                                    </div>
                                  </TableCell>
                                  <TableCell>
                                    <span className="text-sm">
                                      {specification.pageNumber ||
                                        t("CreateEQ.question.notAvailable")}
                                    </span>
                                  </TableCell>
                                  <TableCell>
                                    <span className="text-sm font-medium">
                                      {specification.similarity_score
                                        ? `${(
                                            specification.similarity_score * 100
                                          ).toFixed(1)}%`
                                        : t("CreateEQ.question.notAvailable")}
                                    </span>
                                  </TableCell>
                                  <TableCell>
                                    <span className="text-sm text-muted-foreground">
                                      {formatDate(specification.createdAt)}
                                    </span>
                                  </TableCell>
                                </TableRow>
                              )
                            )}
                          </TableBody>
                        </Table>
                      ) : (
                        <div className="text-center py-4 text-muted-foreground">
                          {t("CreateEQ.question.noSpecificationsFound")}
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                </div>
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  {t("CreateEQ.question.searchNoResults")}
                </div>
              )}
            </div>
          )}

          <FileUpload
            label={t("CreateEQ.fileUpload.attachment")}
            accept="image/*"
            files={question.suggestionImages}
            onFilesChange={(files) =>
              onQuestionChange(question.id, "suggestionImages", files)
            }
            description={t("CreateEQ.fileUpload.limitDescription")}
          />
        </div>

        {/* Customer Response Section */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor={`customerResponse-${question.id}`}>
              {t("CreateEQ.question.customerResponse")}
            </Label>
            <Textarea
              id={`customerResponse-${question.id}`}
              value={question.customerResponse || ""}
              onChange={(e) =>
                onQuestionChange(
                  question.id,
                  "customerResponse",
                  e.target.value
                )
              }
              placeholder={t("CreateEQ.question.customerResponsePlaceholder")}
              className="min-h-[100px]"
            />
          </div>

          <FileUpload
            label={t("CreateEQ.fileUpload.customerResponseAttachment")}
            accept="image/*"
            files={question.customerResponseImages || []}
            onFilesChange={(files) =>
              onQuestionChange(question.id, "customerResponseImages", files)
            }
            description={t("CreateEQ.fileUpload.limitDescription")}
          />
        </div>
      </CardContent>
      <ImageViewer
        isOpen={imageViewerOpen}
        images={selectedImages}
        currentIndex={selectedImageIndex}
        imageUrls={imageUrls}
        onClose={() => setImageViewerOpen(false)}
      />
    </Card>
  );
};

export default QuestionForm;
