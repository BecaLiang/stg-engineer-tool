const FAQ = {
  // Page title and main content
  title: 'Frequently Asked Questions',
  
  // Loading states
  loading: 'Loading questions... This may take a moment for large datasets.',
  searching: 'Searching...',
  
  // Error states
  errorLoading: 'Error loading questions',
  errorDescription: 'If you\'re working with a large dataset, please try refreshing the page or contact support.',
  
  // Filters
  filters: {
    selectCustomer: 'Select Customer',
    allCustomers: 'All Customers',
    keyword: 'Keyword',
    startDate: 'Start Date',
    endDate: 'End Date',
    status: 'Status',
    allStatuses: 'All Statuses',
    stgPN: 'STG P/N',
  },
  
  // Table
  table: {
    title: 'Engineering Questions',
    description: 'Description',
    expand: 'Expand',
    collapse: 'Collapse',
    noResults: 'No questions found matching your criteria.',
    noDescription: 'No description available',
  },
  
  // Question details
  details: {
    questionDetails: 'Question Details',
    questionNo: 'Question No.',
    created: 'Created',
    questionId: 'Question ID',
    description: 'Description',
    descriptionImages: 'Description images',
    stgSuggestion: 'STG Suggestion',
    suggestionImages: 'Suggestion images',
    
    // EQ Information
    eqInformation: 'EQ Information',
    eqCreated: 'EQ Created',
    status: 'Status',
    engineer: 'Engineer',
    customer: 'Customer',
    fileName: 'File Name',
    eqId: 'EQ ID',
    
    // Part Numbers
    stgPN: 'STG P/N',
    customerPN: 'Customer P/N',
    factoryPN: 'Factory P/N',
    
    // Technical Specifications
    baseMaterial: 'Base Material',
    solderMask: 'Solder Mask',
    viaPluggingType: 'Via Plugging Type',
    panelSize: 'Panel Size',
    
    // Signature Information
    signatureInformation: 'Signature Information',
    stgSignatureDate: 'STG Signature Date',
    customerSignatureDate: 'Customer Signature Date',
    stgSignatures: 'STG Signatures',
    customerSignatures: 'Customer Signatures',
    signatures: 'signature(s)',
    
    // Customer Response
    customerResponse: 'Customer Response',
    
    // Status values
    unknown: 'Unknown',
  },
  
  // Pagination
  pagination: {
    showing: 'Showing',
    to: 'to',
    of: 'of',
    results: 'results',
    itemsPerPage: 'Items per page:',
    jumpToPage: 'Jump to page:',
    go: 'Go',
  },
  
  // Image section (from ImageSection component)
  images: {
    noContent: 'No content',
    clickToView: 'Click to view',
    resetTranslation: 'Reset translation',
  },
  
  // Translation functionality
  translation: {
    translationFailed: 'Translation failed',
    showOriginal: 'Show original',
    showTranslation: 'Show translation',
    translateTo: 'Translate to',
    translating: 'Translating...',
    tryAgain: 'Try again',
  },
};

export default FAQ; 