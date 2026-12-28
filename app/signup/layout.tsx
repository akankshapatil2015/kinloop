import type { Metadata } from 'next';
import SignupFrame from '@/components/signup/SignupFrame';

export const metadata: Metadata = {
  // The steps only make sense in order, so search engines should start at the home page.
  robots: { index: false, follow: true },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return <SignupFrame>{children}</SignupFrame>;
}
