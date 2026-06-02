import React from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../../../ui/button";
import { Input } from "../../../ui/input";
import { Label } from "../../../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { Card, CardContent } from "../../../ui/card";
import { Calendar } from "../../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../../ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "../../../lib/utils";
import { FilterState } from "../types";

interface EQFiltersProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
  customers: string[];
  engineers: string[];
  statuses: string[];
  isLoading?: boolean;
}

const EQFilters: React.FC<EQFiltersProps> = ({
  filters,
  onFilterChange,
  customers,
  engineers,
  statuses,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  
  return (
    <Card>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {/* Keyword Search */}
          <div className="space-y-2">
            <Label htmlFor="keyword">{t('EQ.filters.keywordSearch')}</Label>
            <Input
              id="keyword"
              placeholder={t('EQ.filters.keywordPlaceholder')}
              value={filters.keyword}
              onChange={(e) => onFilterChange('keyword', e.target.value)}
              disabled={isLoading}
            />
          </div>

          {/* Start Date */}
          <div className="space-y-2">
            <Label>{t('EQ.filters.startDate')}</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !filters.startDate && "text-muted-foreground"
                  )}
                  disabled={isLoading}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.startDate ? format(filters.startDate, "yyyy/MM/dd") : t('EQ.filters.datePlaceholder')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.startDate}
                  onSelect={(date) => onFilterChange('startDate', date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* End Date */}
          <div className="space-y-2">
            <Label>{t('EQ.filters.endDate')}</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !filters.endDate && "text-muted-foreground"
                  )}
                  disabled={isLoading}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {filters.endDate ? format(filters.endDate, "yyyy/MM/dd") : t('EQ.filters.datePlaceholder')}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={filters.endDate}
                  onSelect={(date) => onFilterChange('endDate', date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Customer Name */}
          <div className="space-y-2">
            <Label>{t('EQ.filters.customerName')}</Label>
            <Select 
              value={filters.customerName} 
              onValueChange={(value) => onFilterChange('customerName', value)}
              disabled={isLoading}
            >
              <SelectTrigger>
                <SelectValue placeholder={t('EQ.filters.selectCustomer')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('EQ.filters.allCustomers')}</SelectItem>
                {customers.map((customer: string) => (
                  <SelectItem key={customer} value={customer}>
                    {customer}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Engineer Name */}
          <div className="space-y-2">
            <Label>{t('EQ.filters.engineerName')}</Label>
            <Select 
              value={filters.engineerName} 
              onValueChange={(value) => onFilterChange('engineerName', value)}
              disabled={isLoading}
            >
              <SelectTrigger>
                <SelectValue placeholder={t('EQ.filters.selectEngineer')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('EQ.filters.allEngineers')}</SelectItem>
                {engineers.map((engineer: string) => (
                  <SelectItem key={engineer} value={engineer}>
                    {engineer}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label>{t('EQ.filters.allStatus')}</Label>
            <Select 
              value={filters.status} 
              onValueChange={(value) => onFilterChange('status', value)}
              disabled={isLoading}
            >
              <SelectTrigger>
                <SelectValue placeholder={t('EQ.filters.selectStatus')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('EQ.filters.allStatuses')}</SelectItem>
                {statuses.map((status: string) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EQFilters; 