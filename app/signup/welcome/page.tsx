import type { Metadata } from 'next';
import { WelcomeStep } from '@/components/signup/steps';

export const metadata: Metadata = { title: 'Welcome' };

export default function Page() {
  return <WelcomeStep />;
}
