import type { Metadata } from 'next';
import { EmailStep } from '@/components/signup/steps';

export const metadata: Metadata = { title: 'Your email' };

export default function Page() {
  return <EmailStep />;
}
