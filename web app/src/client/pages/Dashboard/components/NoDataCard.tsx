import React from 'react';
import { Card, CardContent } from '../../../ui/card';
import { AlertCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const NoDataCard: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {t('Dashboard.noDataAvailable')}
              </h3>
              <p className="text-muted-foreground">
                {t('Dashboard.unableToLoadData')}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NoDataCard; 