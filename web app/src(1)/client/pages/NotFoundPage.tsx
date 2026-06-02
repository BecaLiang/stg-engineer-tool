import React from 'react';
import { useAuth } from 'wasp/client/auth';
import { Link as WaspRouterLink, routes } from 'wasp/client/router';
import { useTranslation } from 'react-i18next';
import { Button } from '../ui/button';

export function NotFoundPage() {
  const { data: user } = useAuth();
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center space-y-4">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-8xl font-extrabold tracking-tight text-foreground">
            {t('Auth.notFound.title')}
          </h1>
          <h2 className="text-2xl font-semibold tracking-tight">
            {t('Auth.notFound.pageNotFound')}
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            {t('Auth.notFound.description')}
          </p>
        </div>
        <Button asChild>
          <WaspRouterLink
            to={user ? routes.DashboardRoute.to : routes.LoginRoute.to}
          >
            {t('Auth.notFound.goBackHome')}
          </WaspRouterLink>
        </Button>
      </div>
    </div>
  );
}
