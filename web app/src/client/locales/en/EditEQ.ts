const EditEQ = {
  // Page title and main actions
  title: 'Edit EQ',
  
  // Loading and error states
  loading: 'Loading...',
  notFound: 'EQ not found',
  notFoundOrError: 'EQ not found or an error occurred',
  noEqIdProvided: 'No EQ ID provided',
  fetchError: 'Failed to fetch EQ: {{message}}',
  
  // Form submission
  submit: {
    updateEQ: 'Update EQ',
    updatingEQ: 'Updating EQ...',
    eqUpdateSuccess: 'EQ updated successfully!',
    eqUpdateFailed: 'Failed to update EQ: {{message}}',
    questionCreated: 'Question {{no}} created successfully',
    questionCreateFailed: 'Failed to create question {{no}}: {{message}}',
    questionUpdated: 'Question {{no}} updated successfully',
    questionUpdateFailed: 'Failed to update question {{no}}: {{message}}',
    questionDeleted: 'Question {{no}} deleted successfully',
    questionDeleteFailed: 'Failed to delete question {{no}}: {{message}}',
    allQuestionsProcessed: 'All questions processed successfully',
    questionsOrRefetchFailed: 'Questions processing or data refetch failed: {{message}}',
    refetchEmptyOrEqNotFound: 'Data refreshed but EQ not found',
    refetchFailed: 'Failed to refresh data',
  },
  
  // Validation messages
  validation: {
    noEqId: 'No EQ ID provided',
    customerNameRequired: 'Customer name is required',
    addAtLeastOneQuestion: 'Please add at least one question',
    addContentToQuestion: 'Please add content to at least one question',
  },
};

export default EditEQ; 