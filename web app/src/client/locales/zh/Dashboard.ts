const Dashboard = {
  title: '仪表板',
  
  // Loading and error states
  loading: '加载中...',
  noDataAvailable: '无数据',
  unableToLoadData: '无法加载仪表板数据。请稍后重试。',
  
  // EQs Overview Card
  eqsOverview: {
    title: 'EQ概览',
    legend: {
      reviewingDescription: '工程师问题清单正在起草中',
      pendingDescription: '工程师问题清单等待客户回复',
      closedDescription: '工程师问题清单已确认并关闭。',
    },
  },
  
  // Unresolved EQs Card
  unresolvedEQs: {
    title: '未解决的EQ（按日期）',
    description: '未解决的EQ：状态为审核中和待处理的EQ。',
    daysDescription: '天数 = 系统日期 - EQ创建日期',
    over7Days: '超过7天',
    between2And7Days: '2到7天',
    under2Days: '少于2天',
    eqsCount: '个EQ',
    viewDetails: '查看详情',
  },
  
  // Status labels for chart
  status: {
    closed: '已关闭',
    reviewing: '审核中',
    pending: '待处理',
  },
};

export default Dashboard; 