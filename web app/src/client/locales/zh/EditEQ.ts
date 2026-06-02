const EditEQ = {
  // Page title and main actions
  title: '编辑EQ',
  
  // Loading and error states
  loading: '加载中...',
  notFound: '未找到EQ',
  notFoundOrError: '未找到EQ或发生错误',
  noEqIdProvided: '未提供EQ ID',
  fetchError: '获取EQ失败：{{message}}',
  
  // Form submission
  submit: {
    updateEQ: '更新EQ',
    updatingEQ: '正在更新EQ...',
    eqUpdateSuccess: 'EQ更新成功！',
    eqUpdateFailed: 'EQ更新失败：{{message}}',
    questionCreated: '问题{{no}}创建成功',
    questionCreateFailed: '创建问题{{no}}失败：{{message}}',
    questionUpdated: '问题{{no}}更新成功',
    questionUpdateFailed: '更新问题{{no}}失败：{{message}}',
    questionDeleted: '问题{{no}}删除成功',
    questionDeleteFailed: '删除问题{{no}}失败：{{message}}',
    allQuestionsProcessed: '所有问题处理成功',
    questionsOrRefetchFailed: '问题处理或数据刷新失败：{{message}}',
    refetchEmptyOrEqNotFound: '数据已刷新但未找到EQ',
    refetchFailed: '数据刷新失败',
  },
  
  // Validation messages
  validation: {
    noEqId: '未提供EQ ID',
    customerNameRequired: '客户名称为必填项',
    addAtLeastOneQuestion: '请至少添加一个问题',
    addContentToQuestion: '请至少为一个问题添加内容',
  },
};

export default EditEQ; 