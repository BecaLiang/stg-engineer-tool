import { TableHead } from "../../../ui/table";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

interface SortableHeaderProps {
  field: any;
  children: React.ReactNode;
  sortConfig: any;
  onSort: (field: any) => void;
  className?: string;
}

export default function SortableHeader({
  field,
  children,
  sortConfig,
  onSort,
  className = "",
}: SortableHeaderProps) {
  const getSortIcon = () => {
    if (sortConfig.field !== field) {
      return <ArrowUpDown className="h-4 w-4 opacity-50" />;
    }
    
    if (sortConfig.direction === 'asc') {
      return <ArrowUp className="h-4 w-4" />;
    }
    
    if (sortConfig.direction === 'desc') {
      return <ArrowDown className="h-4 w-4" />;
    }
    
    return <ArrowUpDown className="h-4 w-4 opacity-50" />;
  };

  return (
    <TableHead 
      className={`cursor-pointer hover:bg-muted/50 transition-colors ${className}`}
      onClick={() => onSort(field)}
    >
      <div className="flex items-center space-x-2">
        <span>{children}</span>
        {getSortIcon()}
      </div>
    </TableHead>
  );
} 