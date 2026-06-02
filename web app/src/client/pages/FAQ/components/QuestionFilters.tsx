import { Input } from "../../../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { Search, Filter, X } from "lucide-react";
import { useTranslation } from "react-i18next";

interface QuestionFiltersProps {
  customerFilter: string;
  keyword: string;
  startDate: string;
  endDate: string;
  statusFilter: string;
  stgPn: string;
  uniqueCustomers: string[];
  customerCounts: Record<string, number>;
  uniqueStatuses: string[];
  onCustomerChange: (value: string) => void;
  onKeywordChange: (value: string) => void;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onStgPnChange: (value: string) => void;
}

export default function QuestionFilters({
  customerFilter,
  keyword,
  startDate,
  endDate,
  statusFilter,
  stgPn,
  uniqueCustomers,
  customerCounts,
  uniqueStatuses,
  onCustomerChange,
  onKeywordChange,
  onStartDateChange,
  onEndDateChange,
  onStatusChange,
  onStgPnChange,
}: QuestionFiltersProps) {
  const { t } = useTranslation();
  
  // Helper function to truncate customer names
  const truncateCustomerName = (name: string, maxLength: number = 30) => {
    if (name.length <= maxLength) return name;
    return name.substring(0, maxLength) + "...";
  };

  // Helper function to format customer display with count
  const formatCustomerDisplay = (customer: string) => {
    const truncatedName = truncateCustomerName(customer);
    const count = customerCounts[customer] || 0;
    return `${truncatedName} (${count})`;
  };

  // Sort customers by count in descending order
  const sortedCustomers = [...uniqueCustomers].sort((a, b) => {
    const countA = customerCounts[a] || 0;
    const countB = customerCounts[b] || 0;
    return countB - countA;
  });

  // Check if customer is in top 10
  const isTopTenCustomer = (customer: string, index: number) => {
    return index < 10;
  };
  
  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Select Customer */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            {t('FAQ.filters.selectCustomer')}
          </label>
          <Select value={customerFilter} onValueChange={onCustomerChange}>
            <SelectTrigger>
              <SelectValue placeholder={t('FAQ.filters.allCustomers')}>
                {customerFilter === "all" 
                  ? t('FAQ.filters.allCustomers')
                  : formatCustomerDisplay(customerFilter)
                }
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('FAQ.filters.allCustomers')}</SelectItem>
              {sortedCustomers.map((customer, index) => (
                <SelectItem 
                  key={customer} 
                  value={customer} 
                  title={customer}
                  className={isTopTenCustomer(customer, index) 
                    ? "bg-blue-50 border-l-2 border-l-blue-500 font-semibold text-blue-900" 
                    : ""
                  }
                >
                  <div className="flex items-center">
                    {isTopTenCustomer(customer, index) && (
                      <span className="inline-flex items-center justify-center w-5 h-5 mr-2 text-xs font-bold text-white bg-blue-500 rounded-full">
                        {index + 1}
                      </span>
                    )}
                    <span>{formatCustomerDisplay(customer)}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Keyword */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            {t('FAQ.filters.keyword')}
          </label>
          <Input
            placeholder=""
            value={keyword}
            onChange={(e) => onKeywordChange(e.target.value)}
          />
        </div>

        {/* Start Date */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            {t('FAQ.filters.startDate')}
          </label>
          <Input
            type="date"
            placeholder="YYYY/MM/DD"
            value={startDate}
            onChange={(e) => onStartDateChange(e.target.value)}
          />
        </div>

        {/* End Date */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            {t('FAQ.filters.endDate')}
          </label>
          <Input
            type="date"
            placeholder="YYYY/MM/DD"
            value={endDate}
            onChange={(e) => onEndDateChange(e.target.value)}
          />
        </div>

        {/* Status */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            {t('FAQ.filters.status')}
          </label>
          <Select value={statusFilter} onValueChange={onStatusChange}>
            <SelectTrigger>
              <SelectValue placeholder={t('FAQ.filters.allStatuses')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('FAQ.filters.allStatuses')}</SelectItem>
              {uniqueStatuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* STG P/N */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            {t('FAQ.filters.stgPN')}
          </label>
          <Input
            placeholder=""
            value={stgPn}
            onChange={(e) => onStgPnChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
} 