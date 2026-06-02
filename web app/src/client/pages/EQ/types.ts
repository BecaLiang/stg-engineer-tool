export interface EQData {
  id: string;
  createdAt: string;
  customerName: string;
  engineerName?: string;
  customerPN: string[];
  factoryPN: string[];
  stgPN: string[];
  status?: 'Pending' | 'Reviewing' | 'Closed';
  fileName: string;
}

export interface FilterState {
  keyword: string;
  startDate?: Date;
  endDate?: Date;
  customerName: string;
  engineerName: string;
  status: string;
}

export interface EQFiltersData {
  customers: string[];
  engineers: string[];
  statuses: string[];
}

export interface EQQueryResponse {
  data: EQData[];
  totalCount: number;
  totalPages: number;
  page: number;
  hasNext: boolean;
  hasPrev: boolean;
} 