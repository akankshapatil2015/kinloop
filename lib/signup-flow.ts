import type { SignupData } from '@/types/signup';

/** The screens of the signup flow, in order. Each one has its own URL. */
export const STEPS = ['rules', 'email', 'verify', 'profile', 'location', 'welcome'] as const;
export type StepId = (typeof STEPS)[number];

/** The four numbered steps shown with a progress bar. */
export const WIZARD_STEPS: { id: StepId; label: string }[] = [
  { id: 'email', label: 'Email' },
  { id: 'verify', label: 'Verify' },
  { id: 'profile', label: 'Profile' },
  { id: 'location', label: 'Location' },
];

export type SignupProgress = {
  acceptedRules: boolean;
  emailVerified: boolean;
  complete: boolean;
  data: SignupData;
};

export const stepPath = (step: StepId) => `/signup/${step}`;

export function stepFromPath(pathname: string): StepId | null {
  const segment = pathname.split('/')[2];
  return (STEPS as readonly string[]).includes(segment) ? (segment as StepId) : null;
}

export function previousStep(step: StepId): StepId | null {
  const index = STEPS.indexOf(step);
  return index > 0 ? STEPS[index - 1] : null;
}

/** The furthest screen someone has earned the right to see. */
export function furthestStep(progress: SignupProgress): StepId {
  if (progress.complete) return 'welcome';
  if (!progress.acceptedRules) return 'rules';
  if (!progress.data.email) return 'email';
  if (!progress.emailVerified) return 'verify';
  if (!progress.data.name) return 'profile';
  return 'location';
}

/**
 * Where to send someone who opens `step`, or null if they may stay.
 * Earlier steps are always open, so Back works, until the profile is
 * created; after that, only the welcome screen is.
 */
export function redirectFor(step: StepId, progress: SignupProgress): StepId | null {
  const furthest = furthestStep(progress);
  if (progress.complete) return step === 'welcome' ? null : 'welcome';
  return STEPS.indexOf(step) > STEPS.indexOf(furthest) ? furthest : null;
}
