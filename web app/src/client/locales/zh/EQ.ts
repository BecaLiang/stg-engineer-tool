const EQ = {
  // Page title and main content
  title: '搜索EQ',
  
  // Loading and error states
  loading: {
    title: '正在加载EQ数据...',
    message: '请稍候，我们正在获取EQ数据。',
    error: '加载EQ数据时出错：{{message}}',
  },
  
  // Selection status
  selection: {
    itemsSelected: '已选择{{count}}项',
    selectAll: '全选',
    clearSelection: '清除选择',
  },
  
  // Filters section
  filters: {
    keywordSearch: '关键词搜索',
    keywordPlaceholder: '搜索...',
    startDate: '开始日期',
    endDate: '结束日期',
    datePlaceholder: 'YYYY/MM/DD',
    customerName: '客户名称',
    selectCustomer: '选择客户',
    allCustomers: '所有客户',
    engineerName: '工程师姓名',
    selectEngineer: '选择工程师',
    allEngineers: '所有工程师',
    allStatus: '所有状态',
    selectStatus: '选择状态',
    allStatuses: '所有状态',
  },
  
  // Action buttons
  actions: {
    selectAll: '全选',
    createNewCase: '创建新案例',
    editEQ: '编辑 EQ',
    exportEQ: '导出 EQ',
    deleteSelected: '删除选中的 ({{count}})',
    
    // Toast messages for actions
    selectToEdit: '请选择一个 EQ 记录进行编辑',
    selectOnlyOne: '请只选择一个 EQ 记录进行编辑',
    selectToDelete: '请选择要删除的 EQ 记录',
    selectItemsToDelete: '请选择要删除的项目',
    deleteConfirm: '您确定要删除 {{count}} 个 EQ 记录吗？此操作无法撤销。',
    deleteSuccess: '成功删除了 {{count}} 个 EQ',
    deleteFailed: '删除选中的 EQ 失败',
    exportAll: '导出所有 EQ 记录',
    exportSelected: '导出 {{count}} 个选中的 EQ 记录',
    exportSuccess: '成功导出了 {{count}} 个文件',
    exportFailed: '导出 EQ 失败',
    noFilesToDownload: '没有可下载的文件',
  },
  
  // Data table
  table: {
    headers: {
      select: '选择',
      id: 'ID',
      eqStat: 'EQ状态',
      closeD: '关闭日期',
      customer: '客户',
      customerPN: '客户P/N',
      factoryPN: '工厂P/N',
      engineer: '工程师',
      stgPN: 'STG P/N',
    },
    
    // Table content
    noRecords: '未找到EQ记录',
    unknown: '未知',
    notAvailable: '-',
    
    // Status values
    status: {
      pending: '待处理',
      reviewing: '审核中',
      closed: '已关闭',
      unknown: '未知',
    },
  },
  
  // Pagination
  pagination: {
    pageInfo: '第{{currentPage}}页，共{{totalPages}}页（总计{{totalCount}}项）',
    previousPage: '上一页',
    nextPage: '下一页',
  },

  // File upload functionality
  upload: {
    uploadFile: '上传文件',
    replace: '替换',
    processing: '处理中...',
    success: '成功处理 {{fileName}}，包含 {{questionsCount}} 个问题',
    replaceSuccess: '成功替换为 {{fileName}}，包含 {{questionsCount}} 个问题',
    replaceError: '替换EQ失败。请重试。',
    invalidFileType: '无效的文件类型。仅支持 Excel 文件（.xlsx, .xls）。',
    fileTooLarge: '文件过大。最大大小为 10MB。',
    unsupportedTemplate: '文件不匹配任何支持的模板（CEA、EQ、starteam）。',
    connectionError: '无法连接到处理服务。请稍后重试。',
    generalError: '处理 Excel 文件失败。请重试。',
  },

  // General error message
  error: '错误：{{message}}',
};

export default EQ; 