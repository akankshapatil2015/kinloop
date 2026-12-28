'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import WizardHeader from '@/components/wizard/WizardHeader';
import { previousStep, redirectFor, stepFromPath, stepPath, WIZARD_STEPS } from '@/lib/signup-flow';
import { useSignupProgress } from '@/lib/signup-store';

/**
 * The card every signup screen sits in. It also keeps people on the path:
 * opening a step you haven't reached yet takes you to the one you're up to.
 */
export default function SignupFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const progress = useSignupProgress();
  const step = stepFromPath(pathname);
  const redirect = progress && step ? redirectFor(step, progress) : null;

  useEffect(() => {
    if (redirect) router.replace(stepPath(redirect));
  }, [redirect, router]);

  // Progress is read from the browser, so the first render has nothing to show yet.
  const ready = progress !== null && redirect === null;
  const wizardStep = WIZARD_STEPS.findIndex(({ id }) => id === step) + 1;
  const back = step && previousStep(step);

  return (
    <section className='page flex items-center justify-center'>
      <div className='glass w-full max-w-xl rounded-[28px] p-6 sm:p-9' aria-busy={!ready}>
        {ready ? (
          <>
            {wizardStep > 0 && back && <WizardHeader step={wizardStep} backHref={stepPath(back)} />}
            {children}
          </>
        ) : (
          <div className='min-h-80' />
        )}
      </div>
    </section>
  );
}
