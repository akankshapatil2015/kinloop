'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import { requestOtp, submitProfile, verifyOtp } from '@/lib/mockApi';
import type { SignupData } from '@/types/signup';
import { emptySignupData } from '@/types/signup';

import WizardHeader from './WizardHeader';
import StepEmail from './StepEmail';
import StepOTP from './StepOTP';
import StepPersonal from './StepPersonal';
import StepAdditional from './StepAdditional';
import SuccessScreen from './SuccessScreen';

/** An error message to show the user, or null when the request succeeded. */
export type RequestResult = string | null;

async function attempt(request: () => Promise<unknown>, fallback: string): Promise<RequestResult> {
  try {
    await request();
    return null;
  } catch (error) {
    return error instanceof Error ? error.message : fallback;
  }
}

export default function SignupWizard({ onExit }: { onExit: () => void }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<SignupData>(emptySignupData);

  const sendCode = async (email: string) => {
    const error = await attempt(() => requestOtp(email), 'We couldn’t send your code. Please try again.');
    if (!error) {
      setData((current) => ({ ...current, email }));
      setStep(2);
      toast.success(`Code sent to ${email}`);
    }
    return error;
  };

  const verifyCode = async (code: string) => {
    const error = await attempt(() => verifyOtp(code), 'We couldn’t check that code. Please try again.');
    if (!error) {
      setStep(3);
      toast.success('Email verified');
    }
    return error;
  };

  const resendCode = async () => {
    const error = await attempt(() => requestOtp(data.email), 'We couldn’t resend the code. Please try again.');
    if (!error) toast.success('A new code is on its way');
    return error;
  };

  const savePersonal = (values: Pick<SignupData, 'name' | 'dateOfBirth' | 'phone' | 'pronouns' | 'bio'>) => {
    setData((current) => ({ ...current, ...values }));
    setStep(4);
  };

  const createProfile = async (values: Pick<SignupData, 'state' | 'city'>) => {
    const next = { ...data, ...values };
    const error = await attempt(() => submitProfile(next), 'We couldn’t create your profile. Please try again.');
    if (!error) {
      setData(next);
      setStep(5);
    }
    return error;
  };

  const back = () => {
    if (step === 1) onExit();
    else setStep((current) => current - 1);
  };

  const restart = () => {
    setData(emptySignupData);
    setStep(1);
  };

  return (
    <section className='page flex items-center justify-center'>
      <div className='glass w-full max-w-xl rounded-[28px] p-6 sm:p-9'>
        {step <= 4 && <WizardHeader step={step} onBack={back} />}

        {step === 1 && <StepEmail data={data} onContinue={sendCode} />}
        {step === 2 && <StepOTP email={data.email} onVerify={verifyCode} onResend={resendCode} />}
        {step === 3 && <StepPersonal data={data} onContinue={savePersonal} />}
        {step === 4 && <StepAdditional data={data} onSubmit={createProfile} />}
        {step === 5 && <SuccessScreen name={data.name} onRestart={restart} />}
      </div>
    </section>
  );
}
