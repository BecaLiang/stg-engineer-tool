const Dashboard = {
  title: 'Dashboard',
  
  // Loading and error states
  loading: 'Loading...',
  noDataAvailable: 'No Data Available',
  unableToLoadData: 'Unable to load dashboard data. Please try again later.',
  
  // EQs Overview Card
  eqsOverview: {
    title: 'EQs Overview',
    legend: {
      reviewingDescription: 'Engineer Question List is under drafting',
      pendingDescription: 'Engineer Question List is pending for customers\' reply',
      closedDescription: 'Engineer Question List is confirmed and Closed.',
    },
  },
  
  // Unresolved EQs Card
  unresolvedEQs: {
    title: 'Unresolved EQs (by Date)',
    description: 'Unresolved EQs: EQs with status Reviewing and Pending.',
    daysDescription: 'Days = System Date - EQ Creation Date',
    over7Days: 'Over 7 Days',
    between2And7Days: '2 to 7 Days',
    under2Days: 'Under 2 Days',
    eqsCount: 'EQs',
    viewDetails: 'View Details',
  },
  
  // Status labels for chart
  status: {
    closed: 'Closed',
    reviewing: 'Reviewing',
    pending: 'Pending',
  },
};

export default Dashboard; 