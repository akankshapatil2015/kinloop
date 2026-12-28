import { ArrowRight } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { emailSchema } from '@/lib/validation';
import type { SignupData } from '@/types/signup';
import Input from '@/components/ui/Input';
import Spinner from '@/components/ui/Spinner';
import { site } from '@/lib/site';
export default function StepEmail({
  data,
  onContinue,
}: {
  data: SignupData;
  onContinue: (email: string) => Promise<void>;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<{ email: string }>({
    resolver: zodResolver(emailSchema),
    // Validates as the user types; no extra effect needed.
    mode: 'onChange',
    defaultValues: { email: data.email },
  });
  return (
    <form
      className='step-enter space-y-7'
      onSubmit={handleSubmit(({ email }) => onContinue(email))}
    >
      <div>
        <div className='mb-3 text-xs font-bold uppercase tracking-[.2em] text-brand-300'>
          Welcome to {site.name}
        </div>
        <h2 className='text-3xl font-extrabold sm:text-4xl'>
          Let’s get you in.
        </h2>
        <p className='mt-3 text-sm leading-6 text-muted'>
          Enter your email and we’ll send you a quick verification code.
        </p>
      </div>
      <Input
        id='email'
        label='Email address'
        type='email'
        inputMode='email'
        autoComplete='email'
        placeholder='you@example.com'
        error={errors.email?.message}
        {...register('email')}
      />
      <button
        className='primary-btn flex items-center justify-center gap-2'
        disabled={!isValid || isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Spinner />
            Sending code...
          </>
        ) : (
          <>
            Continue <ArrowRight size={18} />
          </>
        )}
      </button>
    </form>
  );
}
