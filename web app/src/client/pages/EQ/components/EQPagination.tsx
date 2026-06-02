import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../../../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface EQPaginationProps {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
}

const EQPagination: React.FC<EQPaginationProps> = ({
  currentPage,
  totalPages,
  totalCount,
  onPageChange,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="flex items-center justify-between">
      <div className="text-sm text-gray-500">
        {t('EQ.pagination.pageInfo', { currentPage, totalPages, totalCount })}
      </div>
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handlePreviousPage}
          disabled={currentPage === 1 || isLoading}
        >
          <ChevronLeft className="h-4 w-4" />
          {t('EQ.pagination.previousPage')}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleNextPage}
          disabled={currentPage === totalPages || isLoading}
        >
          {t('EQ.pagination.nextPage')}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default EQPagination; 