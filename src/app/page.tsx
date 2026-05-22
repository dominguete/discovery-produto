import LoginForm from '@/components/LoginForm'

export default function LoginPage() {
  const projectName = process.env.NEXT_PUBLIC_PROJECT_NAME ?? 'Discovery Map'
  return <LoginForm projectName={projectName} />
}
