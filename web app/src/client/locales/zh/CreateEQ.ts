const CreateEQ = {
  // Page title and main actions
  title: '创建EQ',
  
  // Form submission
  submit: {
    createEQ: '创建EQ',
    creatingEQ: '正在创建EQ...',
    success: 'EQ创建成功！',
    failed: '创建EQ失败，请重试。',
  },
  
  // Validation messages
  validation: {
    customerNameRequired: '客户名称为必填项',
    addAtLeastOneQuestion: '请至少添加一个问题',
    addContentToQuestion: '请至少为一个问题添加内容',
    enterTextFirst: '请先在工程师建议中输入一些文本',
  },
  
  // Progress tracking
  progress: {
    unsavedChanges: '您的进度会自动保存。您可以安全地关闭此页面并稍后返回。',
    lastSaved: '最后保存',
    justNow: '刚刚',
    minutesAgo: '{{minutes}}分钟前',
  },
  
  // Form reset
  reset: {
    resetForm: '重置表单',
    confirmMessage: '您确定要重置表单吗？所有未保存的更改将丢失。',
    success: '表单已重置',
  },
  
  // EQ Information Form
  eqInformation: {
    title: 'EQ信息',
    customerName: '客户名称',
    customerNameRequired: '客户名称 *',
    customerNamePlaceholder: '请输入客户名称，例如：ABC公司',
    customerPN: '客户P/N',
    customerPNPlaceholder: '请输入客户零件号，例如：83000573B0',
    stgPN: 'STG P/N',
    stgPNPlaceholder: '请输入STG零件号，例如：02R025178.A00',
    factoryPN: '工厂P/N',
    factoryPNPlaceholder: '请输入工厂零件号，例如：J0200464A00.0',
    factoryEngineer: '工厂工程师',
    factoryEngineerPlaceholder: '请输入工厂工程师姓名，例如：张伟',
    date: '日期',
    viaPluggingType: '过孔填充类型',
    viaPluggingTypePlaceholder: '请输入过孔填充类型',
    size: '尺寸 (mm*mm)',
    sizePlaceholder: '请输入交付拼板尺寸，例如：500*600 mm',
    baseMaterial: '基材',
    baseMaterialPlaceholder: '请输入基材类型，例如：FR4',
    solderMask: '阻焊层',
    solderMaskPlaceholder: '请输入阻焊层信息，例如：光泽绿色',
    allStatus: '所有状态',
    selectStatus: '选择状态',
    statusPending: '待处理',
    statusReviewing: '审核中',
    statusClosed: '已关闭',
  },
  
  // EQ List (Questions)
  eqList: {
    title: 'EQ列表',
    newQuestion: '新问题',
    addAnotherQuestion: '添加另一个问题',
    noQuestionsAlert: '请至少添加一个问题。',
  },
  
  // Question Form
  question: {
    title: '问题',
    description: '描述',
    descriptionPlaceholder: '问题描述',
    engineerSuggestion: '工程师建议',
    engineerSuggestionPlaceholder: '工程师建议',
    customerResponse: '客户回复',
    customerResponsePlaceholder: '客户回复',
    
    // AI Analysis functionality
    aiAnalysis: 'AI分析',
    analyzing: '分析中...',
    aiAnalysisSuccess: '描述优化成功！',
    aiAnalysisFailed: '描述分析失败。请重试。',
    
    // Search functionality
    searchSimilar: '搜索相似问题',
    searching: '搜索中...',
    similarQuestions: '相似问题',
    customerSpecifications: '客户规格',
    found: '找到',
    noSimilarFound: '未找到相似问题。请尝试不同的关键词。',
    noSpecificationsFound: '未找到相似规格。请尝试不同的关键词。',
    searchSuccess: '找到 {{count}} 个相似问题和 {{specCount}} 个规格',
    searchNoResults: '未找到相似问题或规格',
    searchFailed: '搜索相似问题失败。请重试。',
    
    // Tabs
    tabs: {
      questions: '问题',
      specifications: '规格',
    },
    
    // Table headers
    tableHeaders: {
      no: '编号',
      description: '描述',
      suggestion: '建议',
      customerResponse: '客户回复',
      similarity: '相似度',
      date: '日期',
      // Specification headers
      customer: '客户',
      fileName: '文件名',
      content: '内容',
      page: '页码',
    },
    
    // Common values
    notAvailable: '不适用',
  },
  
  // File Upload
  fileUpload: {
    uploadImage: '上传图片（不支持Gerber文件）',
    attachment: '附件',
    customerResponseAttachment: '客户回复附件',
    limitDescription: '每个文件限制200MB • JPG、JPEG、PNG',
    noFileChosen: '未选择文件',
    filesSelected: '个文件已选择',
    fileCount: '{{count}}',
    dragAndDrop: '拖拽文件到此处',
    chooseFiles: '选择文件',
    uploading: '上传中...',
    
    // File operations
    uploadSuccess: '成功上传{{count}}个文件',
    uploadFailed: '上传文件失败',
    uploadFailedSingle: '上传{{fileName}}失败',
    downloadSuccess: '文件下载成功',
    downloadFailed: '文件下载失败',
    deleteSuccess: '文件删除成功',
    deleteFailed: '删除文件失败',
    
    // Validation messages
    fileTooLarge: '文件{{fileName}}过大。最大大小为{{maxSize}}MB。',
    fileTypeNotAccepted: '文件{{fileName}}不是可接受的文件类型。',
    
    // File info
    megabytes: 'MB',
  },
};

export default CreateEQ; 