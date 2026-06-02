import React, { useState, useEffect } from 'react';
import { 
  getDashboardAnalytics, 
} from 'wasp/client/operations';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend as ChartLegend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  ChartLegend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

import DefaultLayout from "../layout/DefaultLayout";
import { 
  EQsOverviewChart,
  UnresolvedEQsCard,
  LoadingSkeleton,
  NoDataCard
} from './components';

interface DashboardData {
  totalApprovals: number;
  totalQuestions: number;
  thisMonthApprovals: number;
  thisMonthQuestions: number;
  approvalGrowth: number;
  questionGrowth: number;
  recentActivity: number;
  avgResolutionTime: number;
  statusDistribution: Array<{ status: string; count: number }>;
  topCustomers: Array<{ name: string; count: number }>;
  unresolvedEQs: {
    over7Days: number;
    between2And7Days: number;
    under2Days: number;
  };
}

interface UnresolvedEQs {
  over7Days: number;
  between2And7Days: number;
  under2Days: number;
}

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [unresolvedEQs, setUnresolvedEQs] = useState<UnresolvedEQs>({
    over7Days: 0,
    between2And7Days: 0,
    under2Days: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const analytics = await getDashboardAnalytics();
        const data = (analytics as any).data as DashboardData;
        setDashboardData(data);
        
        // Use dynamic data from the API
        setUnresolvedEQs({
          over7Days: data.unresolvedEQs.over7Days,
          between2And7Days: data.unresolvedEQs.between2And7Days,
          under2Days: data.unresolvedEQs.under2Days
        });
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (!dashboardData) {
    return <NoDataCard />;
  }

  return (
    <div className="p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <EQsOverviewChart statusDistribution={dashboardData.statusDistribution} />
          <UnresolvedEQsCard unresolvedEQs={unresolvedEQs} />
        </div>
      </div>
    </div>
  );
};

export default DefaultLayout(Dashboard);