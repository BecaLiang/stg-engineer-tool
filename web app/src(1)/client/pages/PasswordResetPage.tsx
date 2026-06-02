import { Link as WaspRouterLink, routes } from 'wasp/client/router';
import { ResetPasswordForm } from 'wasp/client/auth';
import { AuthPageLayout } from './AuthPageLayout';
import { useTranslation } from 'react-i18next';
import logo from '../static/logo.png';

export function PasswordResetPage() {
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
      <ResetPasswordForm appearance={appearance} logo={logo} />
      <br />
      <span className='text-sm font-medium text-gray-900'>
        {t('Auth.passwordReset.allGood')} <WaspRouterLink to={routes.LoginRoute.to}>{t('Auth.passwordReset.goToLogin')}</WaspRouterLink>
      </span>
    </AuthPageLayout>
  );
}
