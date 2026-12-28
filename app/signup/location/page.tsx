import type { Metadata } from 'next';
import { LocationStep } from '@/components/signup/steps';

export const metadata: Metadata = { title: 'Your location' };

export default function Page() {
  return <LocationStep />;
}
