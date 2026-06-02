const EQ = {
  // Page title and main content
  title: 'Search EQ',
  
  // Loading and error states
  loading: {
    title: 'Loading EQ Data...',
    message: 'Please wait while we fetch the EQ data.',
    error: 'Error loading EQ data: {{message}}',
  },
  
  // Selection status
  selection: {
    itemsSelected: '{{count}} item(s) selected',
    selectAll: 'Select All',
    clearSelection: 'Clear Selection',
  },
  
  // Filters section
  filters: {
    keywordSearch: 'Keyword Search',
    keywordPlaceholder: 'Search...',
    startDate: 'Start Date',
    endDate: 'End Date',
    datePlaceholder: 'YYYY/MM/DD',
    customerName: 'Customer Name',
    selectCustomer: 'Select customer',
    allCustomers: 'All Customers',
    engineerName: 'Engineer Name',
    selectEngineer: 'Select engineer',
    allEngineers: 'All Engineers',
    allStatus: 'All Status',
    selectStatus: 'Select status',
    allStatuses: 'All Status',
  },
  
  // Action buttons
  actions: {
    selectAll: 'Select All',
    createNewCase: 'Create New Case',
    editEQ: 'Edit EQ',
    exportEQ: 'Export EQ',
    deleteSelected: 'Delete Selected ({{count}})',
    
    // Toast messages for actions
    selectToEdit: 'Please select an EQ record to edit',
    selectOnlyOne: 'Please select only one EQ record to edit',
    selectToDelete: 'Please select EQ records to delete',
    selectItemsToDelete: 'Please select items to delete',
    deleteConfirm: 'Are you sure you want to delete {{count}} EQ record(s)? This action cannot be undone.',
    deleteSuccess: '{{count}} EQ(s) deleted successfully',
    deleteFailed: 'Failed to delete selected EQs',
    exportAll: 'Exporting all EQ records',
    exportSelected: 'Exporting {{count}} selected EQ record(s)',
    exportSuccess: 'Successfully exported {{count}} file(s)',
    exportFailed: 'Failed to export EQs',
    noFilesToDownload: 'No files available for download',
  },
  
  // File upload functionality
  upload: {
    uploadFile: 'Upload File',
    replace: 'Replace',
    processing: 'Processing...',
    success: 'Successfully processed {{fileName}} with {{questionsCount}} questions',
    replaceSuccess: 'Successfully replaced with {{fileName}} containing {{questionsCount}} questions',
    replaceError: 'Failed to replace EQ. Please try again.',
    invalidFileType: 'Invalid file type. Only Excel files (.xlsx, .xls) are supported.',
    fileTooLarge: 'File is too large. Maximum size is 10MB.',
    unsupportedTemplate: 'File does not match any supported template (CEA, EQ, starteam).',
    connectionError: 'Unable to connect to processing service. Please try again later.',
    generalError: 'Failed to process Excel file. Please try again.',
  },
  
  // Data table
  table: {
    headers: {
      select: 'Select',
      id: 'ID',
      eqStat: 'EQ Stat',
      closeD: 'Close D',
      customer: 'Customer',
      customerPN: 'Customer P/N',
      factoryPN: 'Factory P/N',
      engineer: 'Engineer',
      stgPN: 'STG P/N',
    },
    
    // Table content
    noRecords: 'No EQ records found',
    unknown: 'Unknown',
    notAvailable: '-',
    
    // Status values
    status: {
      pending: 'Pending',
      reviewing: 'Reviewing',
      closed: 'Closed',
      unknown: 'Unknown',
    },
  },
  
  // Pagination
  pagination: {
    pageInfo: 'Page {{currentPage}} of {{totalPages}} (Total {{totalCount}} items)',
    previousPage: 'Previous Page',
    nextPage: 'Next Page',
  },
  
  // General error message
  error: 'Error: {{message}}',
};

export default EQ; 