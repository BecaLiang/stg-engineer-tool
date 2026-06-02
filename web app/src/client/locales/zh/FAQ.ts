const FAQ = {
  // Page title and main content
  title: 'EQ问题管理器',
  
  // Loading states
  loading: '正在加载问题...对于大型数据集，这可能需要一些时间。',
  searching: '搜索中...',
  
  // Error states
  errorLoading: '加载问题时出错',
  errorDescription: '如果您正在处理大型数据集，请尝试刷新页面或联系支持。',
  
  // Filters
  filters: {
    selectCustomer: '选择客户',
    allCustomers: '所有客户',
    keyword: '关键词',
    startDate: '开始日期',
    endDate: '结束日期',
    status: '状态',
    allStatuses: '所有状态',
    stgPN: 'STG P/N',
  },
  
  // Table
  table: {
    title: '工程问题',
    description: '描述',
    expand: '展开',
    collapse: '收起',
    noResults: '未找到符合条件的问题。',
    noDescription: '无可用描述',
  },
  
  // Question details
  details: {
    questionDetails: '问题详情',
    questionNo: '问题编号',
    created: '创建时间',
    questionId: '问题ID',
    description: '描述',
    descriptionImages: '描述图片',
    stgSuggestion: 'STG建议',
    suggestionImages: '建议图片',
    
    // EQ Information
    eqInformation: 'EQ信息',
    eqCreated: 'EQ创建时间',
    status: '状态',
    engineer: '工程师',
    customer: '客户',
    fileName: '文件名',
    eqId: 'EQ ID',
    
    // Part Numbers
    stgPN: 'STG P/N',
    customerPN: '客户P/N',
    factoryPN: '工厂P/N',
    
    // Technical Specifications
    baseMaterial: '基材',
    solderMask: '阻焊层',
    viaPluggingType: '过孔填充类型',
    panelSize: '拼板尺寸',
    
    // Signature Information
    signatureInformation: '签名信息',
    stgSignatureDate: 'STG签名日期',
    customerSignatureDate: '客户签名日期',
    stgSignatures: 'STG签名',
    customerSignatures: '客户签名',
    signatures: '个签名',
    
    // Customer Response
    customerResponse: '客户回复',
    
    // Status values
    unknown: '未知',
  },
  
  // Pagination
  pagination: {
    showing: '显示',
    to: '到',
    of: '共',
    results: '条结果',
    itemsPerPage: '每页条数：',
    jumpToPage: '跳转到页面：',
    go: '跳转',
  },
  
  // Image section (from ImageSection component)
  images: {
    noContent: '无内容',
    clickToView: '点击查看',
    resetTranslation: '重置翻译',
  },
  
  // Translation functionality
  translation: {
    translationFailed: '翻译失败',
    showOriginal: '显示原文',
    showTranslation: '显示翻译',
    translateTo: '翻译为',
    translating: '翻译中...',
    tryAgain: '重试',
  },
};

export default FAQ; 