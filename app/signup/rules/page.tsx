import type { Metadata } from 'next';
import { RulesStep } from '@/components/signup/steps';

export const metadata: Metadata = { title: 'Community rules' };

export default function Page() {
  return <RulesStep />;
}
