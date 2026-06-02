const CreateEQ = {
  // Page title and main actions
  title: 'Create EQ',
  
  // Form submission
  submit: {
    createEQ: 'Create EQ',
    creatingEQ: 'Creating EQ...',
    success: 'EQ created successfully!',
    failed: 'Failed to create EQ. Please try again.',
  },
  
  // Validation messages
  validation: {
    customerNameRequired: 'Customer name is required',
    addAtLeastOneQuestion: 'Please add at least one question',
    addContentToQuestion: 'Please add content to at least one question',
    enterTextFirst: 'Please enter some text in Engineer Suggestion first',
  },
  
  // Progress tracking
  progress: {
    unsavedChanges: 'Your progress is automatically saved. You can safely close this page and return later.',
    lastSaved: 'Last saved',
    justNow: 'Just now',
    minutesAgo: '{{minutes}} minutes ago',
  },
  
  // Form reset
  reset: {
    resetForm: 'Reset Form',
    confirmMessage: 'Are you sure you want to reset the form? All unsaved changes will be lost.',
    success: 'Form has been reset',
  },
  
  // EQ Information Form
  eqInformation: {
    title: 'EQ Information',
    customerName: 'Customer Name',
    customerNameRequired: 'Customer Name *',
    customerNamePlaceholder: 'Please enter customer name, e.g., ABC Company',
    customerPN: 'Customer P/N',
    customerPNPlaceholder: 'Please enter customer part number, e.g., 83000573B0',
    stgPN: 'STG P/N',
    stgPNPlaceholder: 'Please enter STG part number, e.g., 02R025178.A00',
    factoryPN: 'Factory P/N',
    factoryPNPlaceholder: 'Please enter factory part number, e.g., J0200464A00.0',
    factoryEngineer: 'Factory Engineer',
    factoryEngineerPlaceholder: 'Please enter factory engineer name, e.g., Zhang Wei',
    date: 'Date',
    viaPluggingType: 'Via Plugging Type',
    viaPluggingTypePlaceholder: 'Please enter via plugging type',
    size: 'Size (mm*mm)',
    sizePlaceholder: 'Please enter delivery panel size, e.g., 500*600 mm',
    baseMaterial: 'Base Material',
    baseMaterialPlaceholder: 'Please enter base material type, e.g., FR4',
    solderMask: 'Solder Mask',
    solderMaskPlaceholder: 'Please enter solder mask information, e.g., Glossy Green',
    allStatus: 'All Status',
    selectStatus: 'Select status',
    statusPending: 'Pending',
    statusReviewing: 'Reviewing',
    statusClosed: 'Closed',
  },
  
  // EQ List (Questions)
  eqList: {
    title: 'EQ List',
    newQuestion: 'New Question',
    addAnotherQuestion: 'Add Another Question',
    noQuestionsAlert: 'Please add at least one question.',
  },
  
  // Question Form
  question: {
    title: 'Question',
    description: 'Description',
    descriptionPlaceholder: 'Question Description',
    engineerSuggestion: 'Engineer Suggestion',
    engineerSuggestionPlaceholder: 'Engineer Suggestion',
    customerResponse: 'Customer Response',
    customerResponsePlaceholder: 'Customer Response',
    
    // AI Analysis functionality
    aiAnalysis: 'AI Analysis',
    analyzing: 'Analyzing...',
    aiAnalysisSuccess: 'Description refined successfully!',
    aiAnalysisFailed: 'Failed to analyze description. Please try again.',
    
    // Search functionality
    searchSimilar: 'Search Similar Questions',
    searching: 'Searching...',
    similarQuestions: 'Similar Questions',
    customerSpecifications: 'Customer Specifications',
    found: 'found',
    noSimilarFound: 'No similar questions found. Try different keywords.',
    noSpecificationsFound: 'No similar specifications found. Try different keywords or customer name.',
    searchSuccess: 'Found {{count}} similar questions and {{specCount}} specifications',
    searchNoResults: 'No similar questions or specifications found',
    searchFailed: 'Failed to search similar questions. Please try again.',
    
    // Tabs
    tabs: {
      questions: 'Questions',
      specifications: 'Specifications',
    },
    
    // Table headers
    tableHeaders: {
      no: 'No.',
      description: 'Description',
      suggestion: 'Suggestion',
      customerResponse: 'Customer Response',
      similarity: 'Similarity',
      date: 'Date',
      // Specification headers
      customer: 'Customer',
      fileName: 'File Name',
      content: 'Content',
      page: 'Page',
    },
    
    // Common values
    notAvailable: 'N/A',
  },
  
  // File Upload
  fileUpload: {
    uploadImage: 'Upload Image (Gerber files not supported)',
    attachment: 'Attachment',
    customerResponseAttachment: 'Customer Response Attachment',
    limitDescription: 'Limit 200MB per file • JPG, JPEG, PNG',
    noFileChosen: 'No file chosen',
    filesSelected: 'file(s) selected',
    fileCount: '{{count}}',
    dragAndDrop: 'Drag and drop files here',
    chooseFiles: 'Choose Files',
    uploading: 'Uploading...',
    
    // File operations
    uploadSuccess: 'Successfully uploaded {{count}} file(s)',
    uploadFailed: 'Failed to upload files',
    uploadFailedSingle: 'Failed to upload {{fileName}}',
    downloadSuccess: 'File downloaded successfully',
    downloadFailed: 'Failed to download file',
    deleteSuccess: 'File deleted successfully',
    deleteFailed: 'Failed to delete file',
    
    // Validation messages
    fileTooLarge: 'File {{fileName}} is too large. Maximum size is {{maxSize}}MB.',
    fileTypeNotAccepted: 'File {{fileName}} is not an accepted file type.',
    
    // File info
    megabytes: 'MB',
  },
};

export default CreateEQ; 