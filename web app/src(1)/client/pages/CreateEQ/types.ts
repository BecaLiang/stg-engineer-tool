export interface Question {
  id: string;
  no: string;
  description: string;
  suggestion: string;
  customerResponse: string;
  descriptionImages: any[];
  suggestionImages: any[];
  customerResponseImages: any[];
}

export interface EQFormData {
  customerName: string;
  stgPN: string[];
  engineerName: string;
  viaPluggingType: string;
  baseMaterial: string;
  customerPN: string[];
  factoryPN: string[];
  date: string;
  panelSize: string;
  solderMask: string;
  status: 'Pending' | 'Reviewing' | 'Closed';
  approvalStatement: string;
  lastSaved?: string; // ISO timestamp of when data was last saved
}

export interface FileUploadFile {
  id: string;
  name: string;
  type: string;
  key: string;
  uploadUrl: string;
}

 