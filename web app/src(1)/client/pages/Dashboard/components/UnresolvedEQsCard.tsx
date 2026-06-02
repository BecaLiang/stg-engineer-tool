import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../ui/card';
import { Button } from '../../../ui/button';
import { routes } from 'wasp/client/router';
import { useTranslation } from 'react-i18next';

interface UnresolvedEQs {
  over7Days: number;
  between2And7Days: number;
  under2Days: number;
}

interface UnresolvedEQsCardProps {
  unresolvedEQs: UnresolvedEQs;
}

const UnresolvedEQsCard: React.FC<UnresolvedEQsCardProps> = ({ unresolvedEQs }) => {
  const { t } = useTranslation();

  const handleOver7DaysClick = () => {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    window.location.href = `${routes.EQRoute.to}?startDate=${sevenDaysAgo}&status=Reviewing`;
  };

  const handleBetween2And7DaysClick = () => {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    window.location.href = `${routes.EQRoute.to}?startDate=${sevenDaysAgo}&endDate=${twoDaysAgo}&status=Reviewing`;
  };

  const handleUnder2DaysClick = () => {
    const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    window.location.href = `${routes.EQRoute.to}?startDate=${twoDaysAgo}&status=Reviewing`;
  };

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-gray-800">
          {t('Dashboard.unresolvedEQs.title')}
        </CardTitle>
        <CardDescription className="text-gray-600">
          {t('Dashboard.unresolvedEQs.description')}<br />
          {t('Dashboard.unresolvedEQs.daysDescription')}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Over 7 Days */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-red-700 mb-2">
              {t('Dashboard.unresolvedEQs.over7Days')}
            </h3>
            <div className="text-4xl font-bold text-red-600 mb-4">
              {unresolvedEQs.over7Days} {t('Dashboard.unresolvedEQs.eqsCount')}
            </div>
            <Button 
              className="w-full bg-blue-500 hover:bg-blue-600 text-white"
              onClick={handleOver7DaysClick}
            >
              {t('Dashboard.unresolvedEQs.viewDetails')}
            </Button>
          </div>
        </div>

        {/* 2 to 7 Days */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-yellow-700 mb-2">
              {t('Dashboard.unresolvedEQs.between2And7Days')}
            </h3>
            <div className="text-4xl font-bold text-yellow-600 mb-4">
              {unresolvedEQs.between2And7Days} {t('Dashboard.unresolvedEQs.eqsCount')}
            </div>
            <Button 
              className="w-full bg-blue-500 hover:bg-blue-600 text-white"
              onClick={handleBetween2And7DaysClick}
            >
              {t('Dashboard.unresolvedEQs.viewDetails')}
            </Button>
          </div>
        </div>

        {/* Under 2 Days */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-green-700 mb-2">
              {t('Dashboard.unresolvedEQs.under2Days')}
            </h3>
            <div className="text-4xl font-bold text-green-600 mb-4">
              {unresolvedEQs.under2Days} {t('Dashboard.unresolvedEQs.eqsCount')}
            </div>
            <Button 
              className="w-full bg-blue-500 hover:bg-blue-600 text-white"
              onClick={handleUnder2DaysClick}
            >
              {t('Dashboard.unresolvedEQs.viewDetails')}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UnresolvedEQsCard; 