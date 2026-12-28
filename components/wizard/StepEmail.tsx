'use client';

import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { emailSchema } from '@/lib/validation';
import { site } from '@/lib/site';
import type { SignupData } from '@/types/signup';
import type { RequestResult } from './SignupWizard';
import { Input } from '@/components/ui/Field';
import FormAlert from '@/components/ui/FormAlert';
import Spinner from '@/components/ui/Spinner';
import StepHeading from '@/components/ui/StepHeading';

export default function StepEmail({
  data,
  onContinue,
}: {
  data: SignupData;
  onContinue: (email: string) => Promise<RequestResult>;
}) {
  const [requestError, setRequestError] = useState<RequestResult>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<{ email: string }>({
    resolver: zodResolver(emailSchema),
    // Check a field when the user leaves it, then live while they fix it.
    mode: 'onTouched',
    defaultValues: { email: data.email },
  });

  return (
    <form
      noValidate
      className='step-enter space-y-7'
      onSubmit={handleSubmit(async ({ email }) => setRequestError(await onContinue(email)))}
    >
      <StepHeading eyebrow={`Welcome to ${site.name}`} title='Let’s get you in.'>
        Enter your email and we’ll send you a 6-digit code to confirm it’s yours.
      </StepHeading>

      <Input
        label='Email address'
        type='email'
        inputMode='email'
        autoComplete='email'
        placeholder='you@example.com'
        error={errors.email?.message}
        {...register('email')}
      />

      <FormAlert message={requestError} />

      <button
        type='submit'
        disabled={isSubmitting}
        className='primary-btn flex items-center justify-center gap-2'
      >
        {isSubmitting ? (
          <>
            <Spinner />
            Sending code…
          </>
        ) : (
          <>
            Send code <ArrowRight size={18} aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}
