import type { Metadata } from 'next';
import { ProfileStep } from '@/components/signup/steps';

export const metadata: Metadata = { title: 'Your profile' };

export default function Page() {
  return <ProfileStep />;
}
