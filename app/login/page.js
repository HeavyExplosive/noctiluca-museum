import AuthForm from '@/components/AuthForm';

export const metadata = { title: 'Sign in | MUSEUM.' };
export default function Login({ searchParams }) {
  return <AuthForm next={searchParams.next} />;
}
