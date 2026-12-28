'use client';

/*
 * Each screen of the flow, connected to the saved progress and the router.
 * The step components themselves only take props, so they are easy to test.
 */

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import TermsPage from '@/components/terms/TermsPage';
import StepAdditional from '@/components/wizard/StepAdditional';
import StepEmail from '@/components/wizard/StepEmail';
import StepOTP from '@/components/wizard/StepOTP';
import StepPersonal from '@/components/wizard/StepPersonal';
import SuccessScreen from '@/components/wizard/SuccessScreen';
import { requestOtp, submitProfile, verifyOtp } from '@/lib/mockApi';
import { attempt } from '@/lib/request';
import { stepPath } from '@/lib/signup-flow';
import { resetProgress, updateProgress, useSignupProgress } from '@/lib/signup-store';
import { emptySignupData } from '@/types/signup';

/** SignupFrame only renders a step once progress has loaded. */
function useProgress() {
  const progress = useSignupProgress();
  if (!progress) throw new Error('Signup steps must be rendered inside SignupFrame.');
  return progress;
}

export function RulesStep() {
  const router = useRouter();
  const { acceptedRules } = useProgress();
  return (
    <TermsPage
      accepted={acceptedRules}
      onAcceptedChange={(value) => updateProgress({ acceptedRules: value })}
      onContinue={() => router.push(stepPath('email'))}
    />
  );
}

export function EmailStep() {
  const router = useRouter();
  const { data } = useProgress();
  return (
    <StepEmail
      data={data}
      onContinue={async (email) => {
        const error = await attempt(() => requestOtp(email), 'We couldn’t send your code. Please try again.');
        if (!error) {
          // A new code means this address still has to be confirmed.
          updateProgress({ data: { ...data, email }, emailVerified: false });
          router.push(stepPath('verify'));
          toast.success(`Code sent to ${email}`);
        }
        return error;
      }}
    />
  );
}

export function VerifyStep() {
  const router = useRouter();
  const { data } = useProgress();
  return (
    <StepOTP
      email={data.email}
      onVerify={async (code) => {
        const error = await attempt(() => verifyOtp(code), 'We couldn’t check that code. Please try again.');
        if (!error) {
          updateProgress({ emailVerified: true });
          router.push(stepPath('profile'));
          toast.success('Email verified');
        }
        return error;
      }}
      onResend={async () => {
        const error = await attempt(() => requestOtp(data.email), 'We couldn’t resend the code. Please try again.');
        if (!error) toast.success('A new code is on its way');
        return error;
      }}
    />
  );
}

export function ProfileStep() {
  const router = useRouter();
  const { data } = useProgress();
  return (
    <StepPersonal
      data={data}
      onContinue={(values) => {
        updateProgress({ data: { ...data, ...values } });
        router.push(stepPath('location'));
      }}
    />
  );
}

export function LocationStep() {
  const { data } = useProgress();
  return (
    <StepAdditional
      data={data}
      onSubmit={async (values) => {
        const profile = { ...data, ...values };
        const error = await attempt(() => submitProfile(profile), 'We couldn’t create your profile. Please try again.');
        if (!error) {
          // Keep only the name for the welcome screen; the rest has been sent.
          // SignupFrame then moves to the welcome screen, replacing this one in history.
          updateProgress({ complete: true, data: { ...emptySignupData, name: profile.name } });
        }
        return error;
      }}
    />
  );
}

export function WelcomeStep() {
  const router = useRouter();
  const { data } = useProgress();
  return (
    <SuccessScreen
      name={data.name}
      onRestart={() => {
        resetProgress();
        router.replace(stepPath('rules'));
      }}
    />
  );
}
