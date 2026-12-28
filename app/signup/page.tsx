import { redirect } from 'next/navigation';
import { stepPath } from '@/lib/signup-flow';

export default function SignupIndex() {
  redirect(stepPath('rules'));
}
