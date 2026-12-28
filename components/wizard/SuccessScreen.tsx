'use client';

import { Check } from 'lucide-react';
import StepHeading from '@/components/ui/StepHeading';
import { site } from '@/lib/site';

export default function SuccessScreen({ name, onRestart }: { name: string; onRestart: () => void }) {
  return (
    <div className='step-enter py-6 text-center'>
      <div className='mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-sun-400 shadow-2xl shadow-brand-500/20'>
        <Check size={38} strokeWidth={3} className='text-ink' aria-hidden />
      </div>
      <StepHeading eyebrow='You’re in' title={`Welcome to the loop${name ? `, ${name}` : ''}.`}>
        <p className='mx-auto max-w-md'>
          Your profile is ready. {site.name} is a portfolio demo, so there’s no app behind this
          signup yet, but you’ve seen the whole flow.
        </p>
      </StepHeading>
      <button type='button' onClick={onRestart} className='primary-btn mx-auto mt-8 max-w-sm'>
        Start over
      </button>
    </div>
  );
}
