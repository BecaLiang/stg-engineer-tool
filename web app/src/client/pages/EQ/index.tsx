import React, { useState, useEffect } from "react";
import { useQuery, useAction } from "wasp/client/operations";
import {
  getEQs,
  getEQFilters,
  deleteEQ,
  exportEQ,
} from "wasp/client/operations";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import DefaultLayout from "../layout/DefaultLayout";
import { toast } from "sonner";
import {
  EQFilters,
  EQActionButtons,
  EQDataTable,
  EQPagination,
} from "./components";
import { EQData, FilterState, EQFiltersData, EQQueryResponse } from "./types";

const EQ = () => {
  const { t } = useTranslation();
  const location = useLocation();
  
  // Get URL parameters
  const urlParams = new URLSearchParams(location.search);
  const urlStartDate = urlParams.get('startDate') || undefined;
  const urlEndDate = urlParams.get('endDate') || undefined;
  const urlStatus = urlParams.get('status') || "all";
  
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [selectAll, setSelectAll] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [filters, setFilters] = useState<FilterState>({
    keyword: "",
    startDate: urlStartDate ? new Date(urlStartDate) : undefined,
    endDate: urlEndDate ? new Date(urlEndDate + "T23:59:59.999Z") : undefined,
    customerName: "all",
    engineerName: "all",
    status: urlStatus,
  });

  // API calls
  const deleteEQAction = useAction(deleteEQ);
  const exportEQAction = useAction(exportEQ);

  // Build query parameters
  const queryParams = {
    skip: (currentPage - 1) * itemsPerPage,
    take: itemsPerPage,
    where: {
      ...(filters.keyword && {
        OR: [
          // EQ model fields
          { fileName: { contains: filters.keyword, mode: "insensitive" } },
          { baseMaterial: { contains: filters.keyword, mode: "insensitive" } },
          { solderMask: { contains: filters.keyword, mode: "insensitive" } },
          {
            viaPluggingType: { contains: filters.keyword, mode: "insensitive" },
          },
          { panelSize: { contains: filters.keyword, mode: "insensitive" } },
          { customerPN: { has: filters.keyword } },
          { factoryPN: { has: filters.keyword } },
          { stgPN: { has: filters.keyword } },
          { stgSignatures: { has: filters.keyword } },
          { customerSignatures: { has: filters.keyword } },
          // Question model fields (via relation)
          {
            questions: {
              some: {
                description: { contains: filters.keyword, mode: "insensitive" },
              },
            },
          },
          {
            questions: {
              some: {
                suggestion: { contains: filters.keyword, mode: "insensitive" },
              },
            },
          },
          {
            questions: {
              some: {
                customerResponse: {
                  contains: filters.keyword,
                  mode: "insensitive",
                },
              },
            },
          },
        ],
      }),
      ...(filters.customerName &&
        filters.customerName !== "all" && {
          customerName: { contains: filters.customerName, mode: "insensitive" },
        }),
      ...(filters.engineerName &&
        filters.engineerName !== "all" && {
          engineerName: { contains: filters.engineerName, mode: "insensitive" },
        }),
      ...(filters.status &&
        filters.status !== "all" && { status: filters.status }),
      ...(filters.startDate && {
        createdAt: {
          gte: filters.startDate,
          ...(filters.endDate && { lte: filters.endDate }),
        },
      }),
    },
    orderBy: { createdAt: "desc" },
  };

  const {
    data: eqData,
    isLoading: isLoadingEQs,
    error: eqError,
  } = useQuery(getEQs, queryParams);
  const { data: filtersData, isLoading: isLoadingFilters } = useQuery(
    getEQFilters,
    {}
  );

  const eqs: EQData[] = eqData?.data || [];
  const totalCount = eqData?.totalCount || 0;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const customers = filtersData?.data?.customers || [];
  const engineers = filtersData?.data?.engineers || [];
  const statuses = filtersData?.data?.statuses || [];

  // Handle select all
  useEffect(() => {
    if (selectAll) {
      setSelectedItems(eqs.map((eq) => eq.id));
    } else {
      setSelectedItems([]);
    }
  }, [selectAll, eqs]);

  // Reset selections when data changes
  useEffect(() => {
    setSelectedItems([]);
    setSelectAll(false);
  }, [currentPage, filters]);

  const handleItemSelect = (itemId: string, checked: boolean) => {
    if (checked) {
      setSelectedItems((prev) => [...prev, itemId]);
    } else {
      setSelectedItems((prev) => prev.filter((id) => id !== itemId));
      setSelectAll(false);
    }
  };

  const handleSelectAllChange = (checked: boolean) => {
    setSelectAll(checked);
  };

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to first page when filtering
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleDeleteSelected = async () => {
    if (selectedItems.length === 0) {
      toast.error(t("EQ.actions.selectItemsToDelete"));
      return;
    }

    try {
      const confirmDelete = window.confirm(
        t("EQ.actions.deleteConfirm", { count: selectedItems.length })
      );

      if (!confirmDelete) {
        return;
      }

      for (const id of selectedItems) {
        await deleteEQAction({ id });
      }
      toast.success(
        t("EQ.actions.deleteSuccess", { count: selectedItems.length })
      );
      setSelectedItems([]);
      setSelectAll(false);
    } catch (error) {
      console.error("Error deleting EQs:", error);
      toast.error(t("EQ.actions.deleteFailed"));
    }
  };

  const handleExportEQ = async () => {
    try {
      if (selectedItems.length === 0) {
        toast.info(t("EQ.actions.exportAll"));
        // Export all EQs
        const result = await exportEQAction({});
        if (result.success && result.data) {
          downloadOriginalFiles(result.data);
          const fileCount = result.data.filter(
            (eq: any) => eq.originalFile?.downloadUrl
          ).length;
          toast.success(t("EQ.actions.exportSuccess", { count: fileCount }));
        }
      } else {
        toast.info(
          t("EQ.actions.exportSelected", { count: selectedItems.length })
        );
        // Export selected EQs
        const result = await exportEQAction({ eqIds: selectedItems });
        if (result.success && result.data) {
          downloadOriginalFiles(result.data);
          const fileCount = result.data.filter(
            (eq: any) => eq.originalFile?.downloadUrl
          ).length;
          toast.success(t("EQ.actions.exportSuccess", { count: fileCount }));
        }
      }
    } catch (error) {
      console.error("Error exporting EQs:", error);
      toast.error(t("EQ.actions.exportFailed"));
    }
  };

  const downloadOriginalFiles = (data: any[]) => {
    const filesWithUrls = data.filter(
      (eq) => eq.originalFile && eq.originalFile.downloadUrl
    );

    if (filesWithUrls.length === 0) {
      toast.warning(t("EQ.actions.noFilesToDownload"));
      return;
    }

    // Download original files with staggered timing to avoid browser blocking
    filesWithUrls.forEach((eq, index) => {
      setTimeout(() => {
        const fileLink = document.createElement("a");
        fileLink.href = eq.originalFile.downloadUrl;
        fileLink.download =
          eq.originalFile.name || `${eq.customerName}_${eq.fileName}`;
        fileLink.target = "_blank";
        document.body.appendChild(fileLink);
        fileLink.click();
        document.body.removeChild(fileLink);
      }, index * 1000); // Stagger downloads by 1 second each
    });
  };

  const downloadExportedData = (data: any[], filename: string) => {
    // This function is no longer used but keeping for backward compatibility
    downloadOriginalFiles(data);
  };

  if (eqError) {
    return (
      <div className="p-6">
        <div className="text-red-500">
          {t("EQ.error", { message: eqError.message })}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">{t("EQ.title")}</h1>
        {selectedItems.length > 0 && (
          <div className="text-sm text-blue-600 font-medium">
            {t("EQ.selection.itemsSelected", { count: selectedItems.length })}
          </div>
        )}
      </div>

      {/* Search and Filters */}
      <EQFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        customers={customers}
        engineers={engineers}
        statuses={statuses}
        isLoading={isLoadingFilters}
      />

      {/* Action Buttons */}
      <EQActionButtons
        selectedItems={selectedItems}
        selectAll={selectAll}
        onSelectAllChange={handleSelectAllChange}
        onExportEQ={handleExportEQ}
        onDeleteSelected={handleDeleteSelected}
        isLoading={isLoadingEQs}
      />

      {/* Data Table */}
      <EQDataTable
        eqs={eqs}
        selectedItems={selectedItems}
        onItemSelect={handleItemSelect}
        currentPage={currentPage}
        itemsPerPage={itemsPerPage}
        isLoading={isLoadingEQs}
      />

      {/* Pagination */}
      {totalCount > 0 && (
        <EQPagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={totalCount}
          onPageChange={handlePageChange}
          isLoading={isLoadingEQs}
        />
      )}
    </div>
  );
};

export default DefaultLayout(EQ);
