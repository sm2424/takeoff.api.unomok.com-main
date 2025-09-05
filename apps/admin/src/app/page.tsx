import { LoginPage } from '@/modules/auth/pages/login-page';
import AuthLayout from './auth/layout';

export default function Login() {
  return (
    <AuthLayout>
      <LoginPage />
    </AuthLayout>
  );
}
