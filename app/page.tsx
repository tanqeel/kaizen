import { redirect } from 'next/navigation';
import { getSessionUser } from '@/lib/auth';
import LandingPage from '@/components/landing-page';

/**
 * Public root: signed-in users go straight to their dashboard,
 * everyone else sees the public landing page (never a login wall).
 */
export default async function HomePage() {
  const user = await getSessionUser();
  if (user) redirect('/dashboard');
  return <LandingPage />;
}
