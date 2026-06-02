import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Card, CardContent, CardHeader, CardTitle } from '../../../ui/card';
import { useTranslation } from 'react-i18next';

const COLORS = {
  'Reviewing': '#f97316', 
  'Pending': '#10b981',
  'Closed': '#2563eb',
};

interface StatusDistribution {
  status: string;
  count: number;
}

interface EQsOverviewChartProps {
  statusDistribution: StatusDistribution[];
}

const EQsOverviewChart: React.FC<EQsOverviewChartProps> = ({ statusDistribution }) => {
  const { t } = useTranslation();

  // Prepare chart data - ensure all statuses are included
  const allStatuses = ['Closed', 'Reviewing', 'Pending'];
  const statusCounts = statusDistribution.reduce((acc, item) => {
    acc[item.status] = item.count;
    return acc;
  }, {} as Record<string, number>);

  const chartData = {
    labels: allStatuses.map(status => {
      switch(status) {
        case 'Closed': return t('Dashboard.status.closed');
        case 'Reviewing': return t('Dashboard.status.reviewing');
        case 'Pending': return t('Dashboard.status.pending');
        default: return status;
      }
    }),
    datasets: [
      {
        data: allStatuses.map(status => statusCounts[status] || 0),
        backgroundColor: allStatuses.map(status => COLORS[status as keyof typeof COLORS]),
        borderColor: allStatuses.map(status => COLORS[status as keyof typeof COLORS]),
        borderWidth: 2,
        hoverBorderWidth: 3,
        hoverBorderColor: '#ffffff',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 14,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';
            return `${label}: ${value} (${percentage}%)`;
          },
        },
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
      },
    },
    elements: {
      arc: {
        borderWidth: 2,
      },
    },
  };

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-gray-800">
          {t('Dashboard.eqsOverview.title')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[400px]">
          <Doughnut data={chartData} options={chartOptions} />
        </div>
        
        {/* Legend Remarks */}
        <div className="mt-6 space-y-2 text-sm text-gray-600 border-t pt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="font-medium">{t('Dashboard.status.reviewing')}:</span>
            <span>{t('Dashboard.eqsOverview.legend.reviewingDescription')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="font-medium">{t('Dashboard.status.pending')}:</span>
            <span>{t('Dashboard.eqsOverview.legend.pendingDescription')}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-600"></div>
            <span className="font-medium">{t('Dashboard.status.closed')}:</span>
            <span>{t('Dashboard.eqsOverview.legend.closedDescription')}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EQsOverviewChart; 