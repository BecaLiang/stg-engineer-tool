import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../ui/card";
import { Badge } from "../../../ui/badge";
import { Button } from "../../../ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import { getStatusColor, formatDate } from "./utils";
import PaginationControls from "./PaginationControls";
import SortableHeader from "./SortableHeader";
import ImageSection from "./ImageSection";

interface QuestionTableProps {
  questions: any[];
  currentPage: number;
  totalPages: number;
  totalCount: number;
  itemsPerPage: number;
  hasNext: boolean;
  hasPrev: boolean;
  sortConfig: any;
  onPageChange: (page: number) => void;
  onItemsPerPageChange: (value: number) => void;
  onSort: (field: any) => void;
}

export default function QuestionTable({
  questions,
  currentPage,
  totalPages,
  totalCount,
  itemsPerPage,
  hasNext,
  hasPrev,
  sortConfig,
  onPageChange,
  onItemsPerPageChange,
  onSort,
}: QuestionTableProps) {
  const { t } = useTranslation();
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const toggleRow = (questionId: string) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const renderDetailField = (
    label: string,
    value: string | string[] | null | undefined,
    className?: string
  ) => (
    <div className={`flex gap-2 ${className || ""}`}>
      <span className="font-medium text-sm">{label}:</span>
      <span className="text-sm text-muted-foreground">
        {Array.isArray(value) ? value.join(", ") : value || "_____"}
      </span>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("FAQ.table.title")}</CardTitle>
        <CardDescription>
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            totalCount={totalCount}
            itemsPerPage={itemsPerPage}
            hasNext={hasNext}
            hasPrev={hasPrev}
            onPageChange={onPageChange}
            onItemsPerPageChange={onItemsPerPageChange}
          />
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <SortableHeader
                  field="description"
                  sortConfig={sortConfig}
                  onSort={onSort}
                  className="w-full"
                >
                  {t('FAQ.table.description')}
                </SortableHeader>
                <TableHead className="w-[80px]">{t('FAQ.table.expand')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {questions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={2} className="h-24 text-center">
                    {t("FAQ.table.noResults")}
                  </TableCell>
                </TableRow>
              ) : (
                questions.map((question, index) => (
                  <>
                    {/* Main Row - Only Description */}
                    <TableRow key={index} className="hover:bg-muted/50">
                      <TableCell className="font-medium">
                        <div className="max-w-2xl">
                          <p className="text-sm line-clamp-6">
                            {question.description || t("FAQ.table.noDescription")}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={() => toggleRow(question.id)}
                          title={
                            expandedRows.has(question.id)
                              ? t("FAQ.table.collapse")
                              : t("FAQ.table.expand")
                          }
                        >
                          {expandedRows.has(question.id) ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </Button>
                      </TableCell>
                    </TableRow>

                    {/* Expanded Details Row */}
                    {expandedRows.has(question.id) && (
                      <TableRow>
                        <TableCell colSpan={2} className="p-0">
                          <div className="bg-muted/30 p-6 border-t">
                            {/* Question Details Header */}
                            <div className="mb-6">
                              <h3 className="text-lg font-semibold mb-4 text-primary">
                                {t('FAQ.details.questionDetails')}
                              </h3>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                {renderDetailField(t('FAQ.details.questionNo'), question.no)}
                                {renderDetailField(
                                  t('FAQ.details.created'),
                                  formatDate(question.createdAt)
                                )}
                                {renderDetailField(t('FAQ.details.questionId'), question.id)}
                              </div>

                              {/* Full Description */}
                              <div className="mb-4">
                                <ImageSection
                                  label={t('FAQ.details.description')}
                                  text={question.description}
                                  images={[]}
                                />
                              </div>

                              {/* Images Section */}
                              {question.descriptionImages &&
                                question.descriptionImages.length > 0 && (
                                  <div className="mb-6">
                                    <ImageSection
                                      label={t('FAQ.details.descriptionImages')}
                                      text=""
                                      images={question.descriptionImages || []}
                                    />
                                  </div>
                                )}

                              {/* Suggestion Section */}
                              {question.suggestion && (
                                <div className="mb-4">
                                  <ImageSection
                                    label={t('FAQ.details.stgSuggestion')}
                                    text={question.suggestion}
                                    images={[]}
                                  />
                                </div>
                              )}
                            </div>

                            {/* Suggestion Images */}
                            {question.suggestionImages &&
                              question.suggestionImages.length > 0 && (
                                <div className="mb-6">
                                  <ImageSection
                                    label={t('FAQ.details.suggestionImages')}
                                    text=""
                                    images={question.suggestionImages || []}
                                  />
                                </div>
                              )}

                            {/* Horizontal Separator */}
                            <div className="border-t border-gray-300 my-6"></div>

                            {/* EQ Details */}
                            <div className="mb-6">
                              <h3 className="text-lg font-semibold mb-4 text-primary">
                                {t('FAQ.details.eqInformation')}
                              </h3>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                                {renderDetailField(
                                  t('FAQ.details.eqCreated'),
                                  formatDate(question.EQ?.createdAt)
                                )}
                                <div className="flex gap-2">
                                  <span className="font-medium text-sm">
                                    {t('FAQ.details.status')}:
                                  </span>
                                  <Badge
                                    className={getStatusColor(
                                      question.EQ?.status
                                    )}
                                  >
                                    {question.EQ?.status || t('FAQ.details.unknown')}
                                  </Badge>
                                </div>
                                {renderDetailField(
                                  t('FAQ.details.engineer'),
                                  question.EQ?.engineerName
                                )}
                                {renderDetailField(
                                  t('FAQ.details.customer'),
                                  question.EQ?.customerName
                                )}
                                {renderDetailField(
                                  t('FAQ.details.fileName'),
                                  question.EQ?.fileName
                                )}
                                {renderDetailField(t('FAQ.details.eqId'), question.EQ?.id)}
                              </div>

                              {/* Part Numbers Section */}
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                {renderDetailField(
                                  t('FAQ.details.stgPN'),
                                  question.EQ?.stgPN
                                )}
                                {renderDetailField(
                                  t('FAQ.details.customerPN'),
                                  question.EQ?.customerPN
                                )}
                                {renderDetailField(
                                  t('FAQ.details.factoryPN'),
                                  question.EQ?.factoryPN
                                )}
                              </div>

                              {/* Technical Specifications */}
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                                {renderDetailField(
                                  t('FAQ.details.baseMaterial'),
                                  question.EQ?.baseMaterial
                                )}
                                {renderDetailField(
                                  t('FAQ.details.solderMask'),
                                  question.EQ?.solderMask
                                )}
                                {renderDetailField(
                                  t('FAQ.details.viaPluggingType'),
                                  question.EQ?.viaPluggingType ||
                                    question.EQ?.via_plugging_type ||
                                    question.EQ?.ViaPluggingType
                                )}
                                {renderDetailField(
                                  t('FAQ.details.panelSize'),
                                  question.EQ?.panelSize ||
                                    question.EQ?.panel_size ||
                                    question.EQ?.PanelSize
                                )}
                              </div>

                              {/* Signature Information */}
                              {(question.EQ?.stgSignatureDate ||
                                question.EQ?.customerSignatureDate) && (
                                <div className="mt-4 p-3 bg-green-50 rounded-md border border-green-200">
                                  <h4 className="font-medium text-sm mb-2 text-green-800">
                                    {t('FAQ.details.signatureInformation')}
                                  </h4>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {question.EQ?.stgSignatureDate && (
                                      <div>
                                        {renderDetailField(
                                          t('FAQ.details.stgSignatureDate'),
                                          formatDate(
                                            question.EQ.stgSignatureDate
                                          )
                                        )}
                                        {question.EQ?.stgSignatures &&
                                          question.EQ.stgSignatures.length >
                                            0 && (
                                            <div className="mt-1">
                                              <span className="font-medium text-sm">
                                                {t('FAQ.details.stgSignatures')}:
                                              </span>
                                              <span className="text-sm text-muted-foreground ml-2">
                                                {
                                                  question.EQ.stgSignatures
                                                    .length
                                                }{" "}
                                                {t('FAQ.details.signatures')}
                                              </span>
                                            </div>
                                          )}
                                      </div>
                                    )}
                                    {question.EQ?.customerSignatureDate && (
                                      <div>
                                        {renderDetailField(
                                          t('FAQ.details.customerSignatureDate'),
                                          formatDate(
                                            question.EQ.customerSignatureDate
                                          )
                                        )}
                                        {question.EQ?.customerSignatures &&
                                          question.EQ.customerSignatures
                                            .length > 0 && (
                                            <div className="mt-1">
                                              <span className="font-medium text-sm">
                                                {t('FAQ.details.customerSignatures')}:
                                              </span>
                                              <span className="text-sm text-muted-foreground ml-2">
                                                {
                                                  question.EQ.customerSignatures
                                                    .length
                                                }{" "}
                                                {t('FAQ.details.signatures')}
                                              </span>
                                            </div>
                                          )}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Horizontal Separator */}
                            <div className="border-t border-gray-300 my-6"></div>

                            {/* Customer Response */}
                            <div>
                              <ImageSection
                                label={t('FAQ.details.customerResponse')}
                                text={question.customerResponse}
                                images={question.customerResponseImages || []}
                              />
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
