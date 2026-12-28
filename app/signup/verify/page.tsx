import type { Metadata } from 'next';
import { VerifyStep } from '@/components/signup/steps';

export const metadata: Metadata = { title: 'Check your email' };

export default function Page() {
  return <VerifyStep />;
}
