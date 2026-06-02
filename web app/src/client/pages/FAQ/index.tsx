import {
  useQuery,
  getQuestions,
  getQuestionFilters,
} from "wasp/client/operations";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "../../ui/card";
import { QuestionFilters, QuestionTable } from "./components";
import DefaultLayout from "../layout/DefaultLayout";

const FAQ = () => {
  const { t } = useTranslation();
  
  const [customerFilter, setCustomerFilter] = useState("all");
  const [keyword, setKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [startDate, setStartDate] = useState("");
  const [debouncedStartDate, setDebouncedStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [debouncedEndDate, setDebouncedEndDate] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [stgPn, setStgPn] = useState("");
  const [debouncedStgPn, setDebouncedStgPn] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<any>({
    field: null,
    direction: null,
  });
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Debounce keyword to avoid excessive API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKeyword(keyword);
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword]);

  // Debounce STG P/N to avoid excessive API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedStgPn(stgPn);
    }, 500);

    return () => clearTimeout(timer);
  }, [stgPn]);

  // Debounce start date to avoid excessive API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedStartDate(startDate);
    }, 500);

    return () => clearTimeout(timer);
  }, [startDate]);

  // Debounce end date to avoid excessive API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedEndDate(endDate);
    }, 500);

    return () => clearTimeout(timer);
  }, [endDate]);

  // Reset pagination when filters, sorting, or items per page changes
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedKeyword, customerFilter, debouncedStartDate, debouncedEndDate, statusFilter, debouncedStgPn, sortConfig, itemsPerPage]);

  // Build orderBy object for API question
  const getOrderBy = () => {
    if (!sortConfig.field || !sortConfig.direction) {
      return { id: "desc" }; // Default sorting
    }

    // Map frontend field names to database field names for Question model
    const fieldMapping: Record<string, string> = {
      no: "no",
      description: "description",
      suggestion: "suggestion",
      customerResponse: "customerResponse",
    };

    const dbField = fieldMapping[sortConfig.field] || sortConfig.field;
    return { [dbField]: sortConfig.direction };
  };

  const {
    data: response,
    isLoading,
    error,
  } = useQuery(getQuestions, {
    skip: (currentPage - 1) * itemsPerPage,
    take: itemsPerPage,
    where: {
      ...(statusFilter !== "all" && { 
        EQ: {
          status: statusFilter
        }
      }),
      ...(customerFilter !== "all" && {
        EQ: {
                  customerName: {
          contains: customerFilter,
          mode: "insensitive",
        },
        },
      }),
      ...(debouncedStartDate && {
        createdAt: {
          gte: new Date(debouncedStartDate),
        },
      }),
      ...(debouncedEndDate && {
        createdAt: {
          ...((debouncedStartDate && { gte: new Date(debouncedStartDate) }) || {}),
          lte: new Date(debouncedEndDate + "T23:59:59.999Z"),
        },
      }),
      ...(debouncedKeyword && {
        OR: [
          {
            description: { contains: debouncedKeyword, mode: "insensitive" },
          },
          {
            suggestion: { contains: debouncedKeyword, mode: "insensitive" },
          },
        ],
      }),
      ...(debouncedStgPn && {
        EQ: {
          stgPN: { has: debouncedStgPn },
        },
      }),
    },
    orderBy: getOrderBy(),
  });

  // Get filter options from the dedicated filter question
  const { data: filterData } = useQuery(getQuestionFilters, {});

  // Get all questions for customer count calculation (without pagination)
  const { data: allQuestionsResponse } = useQuery(getQuestions, {
    skip: 0,
    take: 10000, // Large number to get all questions for counting
    where: {}, // No filters to get all questions
  });

  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="space-y-6">
          <div className="flex flex-col space-y-2">
            <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse"></div>
          </div>

          {/* Stats cards skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="h-24 bg-gray-200 rounded animate-pulse"
              ></div>
            ))}
          </div>

          {/* Filters skeleton */}
          <div className="h-16 bg-gray-200 rounded animate-pulse"></div>

          {/* Table skeleton */}
          <div className="space-y-4">
            <div className="h-12 bg-gray-200 rounded animate-pulse"></div>
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-16 bg-gray-200 rounded animate-pulse"
              ></div>
            ))}
          </div>

          <div className="text-center text-sm text-muted-foreground">
            {t('FAQ.loading')}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <Card className="border-red-200">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <p className="text-red-600 font-medium">
                {t('FAQ.errorLoading')}
              </p>
              <p className="text-sm text-muted-foreground">{String(error)}</p>
              <p className="text-xs text-muted-foreground">
                {t('FAQ.errorDescription')}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const questions = response?.data || [];
  const totalCount = response?.totalCount || 0;
  const totalThisMonthCount = response?.totalThisMonthCount || 0;
  const totalPages = response?.totalPages || 1;
  const hasNext = response?.hasNext || false;
  const hasPrev = response?.hasPrev || false;

  // Get all questions data for customer counting and unique customer list
  const allQuestions = allQuestionsResponse?.data || [];

  // Use filter data if available, otherwise fall back to all data
  const uniqueStatuses: string[] =
    (filterData?.data?.statuses as string[]) ||
    ([...new Set(questions.map((q: any) => q.EQ?.status))].filter(
      (status: any) => status && status.trim() !== ""
    ) as string[]);

  const uniqueCustomers: string[] =
    (filterData?.data?.customers as string[]) ||
    ([
      ...new Set(
        allQuestions.map(
          (q: any) => q.EQ?.customerName
        )
      ),
    ].filter(
      (customer: any) => customer && customer.trim() !== ""
    ) as string[]);

  // Calculate customer counts for the filter dropdown using all questions data
  const customerCounts = uniqueCustomers.reduce((acc, customer) => {
    const count = allQuestions.filter(
      (q: any) => q.EQ?.customerName === customer
    ).length;
    acc[customer] = count;
    return acc;
  }, {} as Record<string, number>);

  // Handler functions
  const handleCustomerChange = (value: string) => {
    setCustomerFilter(value);
  };

  const handleKeywordChange = (value: string) => {
    setKeyword(value);
  };

  const handleStartDateChange = (value: string) => {
    setStartDate(value);
  };

  const handleEndDateChange = (value: string) => {
    setEndDate(value);
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
  };

  const handleStgPnChange = (value: string) => {
    setStgPn(value);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (value: number) => {
    setItemsPerPage(value);
  };

  const handleSort = (field: any) => {
    setSortConfig((prevConfig: any) => {
      if (prevConfig.field === field) {
        // If clicking the same field, cycle through: asc -> desc -> null
        if (prevConfig.direction === "asc") {
          return { field, direction: "desc" };
        } else if (prevConfig.direction === "desc") {
          return { field: null, direction: null };
        } else {
          return { field, direction: "asc" };
        }
      } else {
        // If clicking a different field, start with asc
        return { field, direction: "asc" };
      }
    });
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">
          {t('FAQ.title')}
        </h1>
      </div>

      {/* Show loading indicator when search is being debounced */}
      {(keyword !== debouncedKeyword || 
        stgPn !== debouncedStgPn || 
        startDate !== debouncedStartDate || 
        endDate !== debouncedEndDate) && (
        <div className="flex items-center justify-center py-2">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
            <span>{t('FAQ.searching')}</span>
          </div>
        </div>
      )}

      {/* Filters */}
      <QuestionFilters
        customerFilter={customerFilter}
        keyword={keyword}
        startDate={startDate}
        endDate={endDate}
        statusFilter={statusFilter}
        stgPn={stgPn}
        uniqueCustomers={uniqueCustomers}
        customerCounts={customerCounts}
        uniqueStatuses={uniqueStatuses}
        onCustomerChange={handleCustomerChange}
        onKeywordChange={handleKeywordChange}
        onStartDateChange={handleStartDateChange}
        onEndDateChange={handleEndDateChange}
        onStatusChange={handleStatusChange}
        onStgPnChange={handleStgPnChange}
      />

      {/* Main Table */}
      <QuestionTable
        questions={questions}
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
        itemsPerPage={itemsPerPage}
        hasNext={hasNext}
        hasPrev={hasPrev}
        sortConfig={sortConfig}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
        onSort={handleSort}
      />
    </div>
  );
};

export default DefaultLayout(FAQ);

