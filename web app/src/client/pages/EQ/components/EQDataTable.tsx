import React from "react";
import { useTranslation } from "react-i18next";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../ui/table";
import { Checkbox } from "../../../ui/checkbox";
import { Badge } from "../../../ui/badge";
import { Card, CardContent } from "../../../ui/card";
import { format } from "date-fns";
import { EQData } from "../types";

interface EQDataTableProps {
  eqs: EQData[];
  selectedItems: string[];
  onItemSelect: (itemId: string, checked: boolean) => void;
  currentPage: number;
  itemsPerPage: number;
  isLoading: boolean;
}

const EQDataTable: React.FC<EQDataTableProps> = ({
  eqs,
  selectedItems,
  onItemSelect,
  currentPage,
  itemsPerPage,
  isLoading,
}) => {
  const { t } = useTranslation();
  
  const getStatusBadgeVariant = (status?: string) => {
    switch (status) {
      case 'Pending':
        return 'secondary';
      case 'Reviewing':
        return 'default';
      case 'Closed':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  const formatDate = (dateString: string) => {
    return format(new Date(dateString), 'yyyy-MM-dd');
  };

  const formatArrayField = (arr: string[]) => {
    return arr.join(', ') || t('EQ.table.notAvailable');
  };

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-12">
                  <span className="sr-only">{t('EQ.table.headers.select')}</span>
                </TableHead>
                <TableHead>{t('EQ.table.headers.id')}</TableHead>
                <TableHead>{t('EQ.table.headers.eqStat')}</TableHead>
                <TableHead>{t('EQ.table.headers.closeD')}</TableHead>
                <TableHead>{t('EQ.table.headers.customer')}</TableHead>
                <TableHead>{t('EQ.table.headers.customerPN')}</TableHead>
                <TableHead>{t('EQ.table.headers.factoryPN')}</TableHead>
                <TableHead>{t('EQ.table.headers.engineer')}</TableHead>
                <TableHead>{t('EQ.table.headers.stgPN')}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8">
                    {t('EQ.loading')}
                  </TableCell>
                </TableRow>
              ) : eqs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8">
                    {t('EQ.table.noRecords')}
                  </TableCell>
                </TableRow>
              ) : (
                eqs.map((eq, index) => (
                  <TableRow 
                    key={eq.id} 
                    className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} ${
                      selectedItems.includes(eq.id) ? "bg-blue-50" : ""
                    }`}
                  >
                    <TableCell>
                      <Checkbox
                        checked={selectedItems.includes(eq.id)}
                        onCheckedChange={(checked) => onItemSelect(eq.id, checked as boolean)}
                      />
                    </TableCell>
                    <TableCell className="font-medium">
                      {(currentPage - 1) * itemsPerPage + index}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(eq.status)}>
                        {eq.status || t('EQ.table.unknown')}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatDate(eq.createdAt)}</TableCell>
                    <TableCell>{eq.customerName}</TableCell>
                    <TableCell 
                      className="max-w-32 truncate" 
                      title={formatArrayField(eq.customerPN)}
                    >
                      {formatArrayField(eq.customerPN)}
                    </TableCell>
                    <TableCell 
                      className="max-w-32 truncate" 
                      title={formatArrayField(eq.factoryPN)}
                    >
                      {formatArrayField(eq.factoryPN)}
                    </TableCell>
                    <TableCell>{eq.engineerName || t('EQ.table.unknown')}</TableCell>
                    <TableCell 
                      className="max-w-32 truncate" 
                      title={formatArrayField(eq.stgPN)}
                    >
                      {formatArrayField(eq.stgPN)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default EQDataTable; 