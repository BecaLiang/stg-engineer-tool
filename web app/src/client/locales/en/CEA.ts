const CEA = {
  // Page title and description
  title: 'Customer Engineering Approvals',
  description: 'Manage and track engineering approval documents',
  
  // Header actions
  newApproval: 'New Approval',
  export: 'Export',
  edit: 'Edit',
  delete: 'Delete',
  
  // Search and filters
  searchPlaceholder: 'Search approvals...',
  clearFilters: 'Clear Filters',
  
  // Filter labels
  filters: {
    customer: 'Customer',
    factoryEngineer: 'Factory Engineer',
    questionStatus: 'Question Status',
    dateFrom: 'Date From',
    dateTo: 'Date To',
    allCustomers: 'All customers',
    allEngineers: 'All engineers',
    allStatuses: 'All statuses',
  },
  
  // Stats cards
  stats: {
    totalApprovals: 'Total Approvals',
    closedApprovals: 'Closed Approvals',
    openApprovals: 'Pending Approvals',
    thisMonth: 'This Month',
  },
  
  // Approval list
  list: {
    title: 'Approvals',
    noApprovals: 'No approvals found',
    noApprovalsDescription: 'Create your first customer engineering approval to get started.',
  },
  
  // Status values
  status: {
    noQuestions: 'No Questions',
    closed: 'Closed',
    open: 'Pending',
    inProgress: 'In Progress',
  },
  
  // Form labels and placeholders
  form: {
    customerName: 'Customer Name',
    customerNameRequired: 'Customer Name *',
    customerNamePlaceholder: 'Enter customer name',
    factoryEngineer: 'Factory Engineer',
    factoryEngineerPlaceholder: 'Enter engineer name',
    fileName: 'File Name',
    fileNameRequired: 'File Name *',
    fileNamePlaceholder: 'Enter file name',
    date: 'Date',
    baseMaterial: 'Base Material',
    baseMaterialPlaceholder: 'Enter base material',
    solderMask: 'Solder Mask',
    solderMaskPlaceholder: 'Enter solder mask',
    approvalStatement: 'Approval Statement',
    approvalStatementPlaceholder: 'Enter approval statement',
    signatureDate: 'Signature Date',
    notSpecified: 'Not specified',
  },
  
  // Part numbers section
  partNumbers: {
    title: 'Part Numbers',
    customerPN: 'Customer P/N',
    customerPNPlaceholder: 'Enter customer part number',
    factoryPN: 'Factory P/N',
    factoryPNPlaceholder: 'Enter factory part number',
    stgPN: 'STG P/N',
    stgPNPlaceholder: 'Enter STG part number',
    addPartNumber: 'Add Part Number',
    removePartNumber: 'Remove',
  },
  
  // Materials section
  materials: {
    title: 'Materials',
  },
  
  // Questions section
  questions: {
    title: 'Engineering Questions',
    addQuestion: 'Add Question',
    removeQuestion: 'Remove Question',
    noQuestions: 'No questions added yet. Click "Add Question" to get started.',
    description: 'Description',
    descriptionPlaceholder: 'Question description',
    factorySuggestion: 'Factory Suggestion',
    factorySuggestionPlaceholder: 'Factory suggestion',
    customerResponse: 'Customer Response',
    customerResponsePlaceholder: 'Customer response',
    status: 'Status',
    images: 'Images',
  },
  
  // Approval section
  approval: {
    title: 'Approval Statement',
    signatures: 'Signatures',
    noApprovalStatement: 'No approval statement provided.',
  },
  
  // Tabs
  tabs: {
    basicInfo: 'Basic Info',
    partNumbers: 'Part Numbers',
    questions: 'Questions',
    approval: 'Approval',
    overview: 'Overview',
    materials: 'Materials',
  },
  
  // Dialog titles and descriptions
  dialogs: {
    create: {
      title: 'Create Customer Engineering Approval',
      description: 'Create a new customer engineering approval with associated questions and documentation.',
    },
    edit: {
      title: 'Edit Customer Engineering Approval',
      description: 'Update the customer engineering approval information.',
    },
    delete: {
      title: 'Delete Customer Engineering Approval',
      description: 'Are you sure you want to delete this customer engineering approval? This action cannot be undone and will permanently remove the approval and all associated questions.',
    },
  },
  
  // Buttons
  buttons: {
    create: 'Create Approval',
    update: 'Update Approval',
    cancel: 'Cancel',
    save: 'Save',
    creating: 'Creating...',
    updating: 'Updating...',
    deleting: 'Deleting...',
  },
  
  // Toast messages
  messages: {
    createSuccess: 'Customer Engineering Approval created successfully',
    updateSuccess: 'Customer Engineering Approval updated successfully',
    deleteSuccess: 'Customer Engineering Approval deleted successfully',
    exportInfo: 'Export functionality will be implemented soon',
    loadError: 'Failed to load Customer Engineering Approvals. Please try again.',
  },
  
  // Loading states
  loading: 'Loading...',
  
  // Error states
  error: 'Error',
};

export default CEA; 