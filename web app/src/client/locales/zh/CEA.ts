const CEA = {
  // Page title and description
  title: '客户工程批准',
  description: '管理和跟踪工程批准文档',
  
  // Header actions
  newApproval: '新建批准',
  export: '导出',
  edit: '编辑',
  delete: '删除',
  
  // Search and filters
  searchPlaceholder: '搜索批准...',
  clearFilters: '清除筛选',
  
  // Filter labels
  filters: {
    customer: '客户',
    factoryEngineer: '工厂工程师',
    questionStatus: '查询状态',
    dateFrom: '开始日期',
    dateTo: '结束日期',
    allCustomers: '所有客户',
    allEngineers: '所有工程师',
    allStatuses: '所有状态',
  },
  
  // Stats cards
  stats: {
    totalApprovals: '总批准数',
    closedApprovals: '已关闭批准',
    openApprovals: '开放批准',
    thisMonth: '本月',
  },
  
  // Approval list
  list: {
    title: '批准',
    noApprovals: '未找到批准',
    noApprovalsDescription: '创建您的第一个客户工程批准以开始使用。',
  },
  
  // Status values
  status: {
    noQuestions: '无查询',
    closed: '已关闭',
    open: '开放',
    inProgress: '进行中',
  },
  
  // Form labels and placeholders
  form: {
    customerName: '客户名称',
    customerNameRequired: '客户名称 *',
    customerNamePlaceholder: '输入客户名称',
    factoryEngineer: '工厂工程师',
    factoryEngineerPlaceholder: '输入工程师姓名',
    fileName: '文件名',
    fileNameRequired: '文件名 *',
    fileNamePlaceholder: '输入文件名',
    date: '日期',
    baseMaterial: '基材',
    baseMaterialPlaceholder: '输入基材',
    solderMask: '阻焊层',
    solderMaskPlaceholder: '输入阻焊层',
    approvalStatement: '批准声明',
    approvalStatementPlaceholder: '输入批准声明',
    signatureDate: '签名日期',
    notSpecified: '未指定',
  },
  
  // Part numbers section
  partNumbers: {
    title: '零件号',
    customerPN: '客户零件号',
    customerPNPlaceholder: '输入客户零件号',
    factoryPN: '工厂零件号',
    factoryPNPlaceholder: '输入工厂零件号',
    stgPN: 'STG零件号',
    stgPNPlaceholder: '输入STG零件号',
    addPartNumber: '添加零件号',
    removePartNumber: '移除',
  },
  
  // Materials section
  materials: {
    title: '材料',
  },
  
  // Questions section
  questions: {
    title: '工程查询',
    addQuestion: '添加查询',
    removeQuestion: '移除查询',
    noQuestions: '尚未添加查询。点击"添加查询"开始。',
    description: '描述',
    descriptionPlaceholder: '查询描述',
    factorySuggestion: '工厂建议',
    factorySuggestionPlaceholder: '工厂建议',
    customerResponse: '客户回复',
    customerResponsePlaceholder: '客户回复',
    status: '状态',
    images: '图片',
  },
  
  // Approval section
  approval: {
    title: '批准声明',
    signatures: '签名',
    noApprovalStatement: '未提供批准声明。',
  },
  
  // Tabs
  tabs: {
    basicInfo: '基本信息',
    partNumbers: '零件号',
    questions: '查询',
    approval: '批准',
    overview: '概览',
    materials: '材料',
  },
  
  // Dialog titles and descriptions
  dialogs: {
    create: {
      title: '创建客户工程批准',
      description: '创建新的客户工程批准，包含相关查询和文档。',
    },
    edit: {
      title: '编辑客户工程批准',
      description: '更新客户工程批准信息。',
    },
    delete: {
      title: '删除客户工程批准',
      description: '您确定要删除此客户工程批准吗？此操作无法撤销，将永久删除批准和所有相关查询。',
    },
  },
  
  // Buttons
  buttons: {
    create: '创建批准',
    update: '更新批准',
    cancel: '取消',
    save: '保存',
    creating: '创建中...',
    updating: '更新中...',
    deleting: '删除中...',
  },
  
  // Toast messages
  messages: {
    createSuccess: '客户工程批准创建成功',
    updateSuccess: '客户工程批准更新成功',
    deleteSuccess: '客户工程批准删除成功',
    exportInfo: '导出功能即将推出',
    loadError: '加载客户工程批准失败。请重试。',
  },
  
  // Loading states
  loading: '加载中...',
  
  // Error states
  error: '错误',
};

export default CEA; 