import { ForgotPasswordForm } from 'wasp/client/auth';
import { AuthPageLayout } from './AuthPageLayout';
import logo from '../static/logo.png';

export function RequestPasswordResetPage() {
  const appearance = {
    colors: {
      brand: 'hsl(var(--primary))', // primary color
      brandAccent: 'hsl(var(--secondary))', // secondary color
      submitButtonText: 'hsl(var(--primary-foreground))',
    },
  };
  return (
    <AuthPageLayout>
      <ForgotPasswordForm appearance={appearance} logo={logo} />
    </AuthPageLayout>
  );
}
