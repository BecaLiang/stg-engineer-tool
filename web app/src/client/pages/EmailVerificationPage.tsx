import { Link as WaspRouterLink, routes } from 'wasp/client/router';
import { VerifyEmailForm } from 'wasp/client/auth';
import { AuthPageLayout } from './AuthPageLayout';
import { useTranslation } from 'react-i18next';
import logo from '../static/logo.png';

export function EmailVerificationPage() {
  const { t } = useTranslation();
  
  const appearance = {
    colors: {
      brand: 'hsl(var(--primary))', // primary color
      brandAccent: 'hsl(var(--secondary))', // secondary color
      submitButtonText: 'hsl(var(--primary-foreground))',
    },
  };
  return (
    <AuthPageLayout>
      <VerifyEmailForm appearance={appearance} logo={logo} />
      <br />
      <span className='text-sm font-medium text-gray-900'>
        {t('Auth.emailVerification.allGood')} <WaspRouterLink to={routes.LoginRoute.to} className='underline'>{t('Auth.emailVerification.goToLogin')}</WaspRouterLink>
      </span>
    </AuthPageLayout>
  );
}
