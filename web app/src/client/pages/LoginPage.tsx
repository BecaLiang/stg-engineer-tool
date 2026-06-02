import { Link as WaspRouterLink, routes } from 'wasp/client/router';
import { LoginForm } from 'wasp/client/auth';
import { AuthPageLayout } from './AuthPageLayout';
import { useTranslation } from 'react-i18next';
import logo from '../static/logo.png';

export default function Login() {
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
      <LoginForm appearance={appearance} logo={logo} />
      <div className='mt-6 text-center'>
        <span className='text-sm text-gray-600'>
          {t('Auth.login.dontHaveAccount')}{' '}
          <WaspRouterLink to={routes.SignupRoute.to} className='font-medium text-indigo-600 hover:text-indigo-500'>
            {t('Auth.login.signUp')}
          </WaspRouterLink>
        </span>
      </div>
      <div className='mt-2 text-center'>
        <span className='text-sm text-gray-600'>
          {t('Auth.login.forgotPassword')}{' '}
          <WaspRouterLink to={routes.RequestPasswordResetRoute.to} className='font-medium text-indigo-600 hover:text-indigo-500'>
            {t('Auth.login.resetPassword')}
          </WaspRouterLink>
        </span>
      </div>
    </AuthPageLayout>
  );
}
