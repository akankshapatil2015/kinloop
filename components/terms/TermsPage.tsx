'use client';

import { ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import BackLink from '@/components/ui/BackLink';
import StepHeading from '@/components/ui/StepHeading';
import { site } from '@/lib/site';

const RULES = [
  ['Be respectful', 'Treat people with respect. No harassment or discrimination.'],
  ['Be yourself', 'Don’t impersonate anyone or mislead people about who you are.'],
  ['Stay safe', 'Meet in public places first and keep personal details private until you’re comfortable.'],
  ['Adults only', `${site.name} is for people aged 18 and over.`],
];

export default function TermsPage({
  accepted,
  onAcceptedChange,
  onContinue,
}: {
  accepted: boolean;
  onAcceptedChange: (value: boolean) => void;
  onContinue: () => void;
}) {
  const [showError, setShowError] = useState(false);
  const invalid = showError && !accepted;

  return (
    <form
      noValidate
      className='step-enter space-y-6'
      onSubmit={(event) => {
        event.preventDefault();
        if (accepted) onContinue();
        else {
          setShowError(true);
          document.getElementById('accept-rules')?.focus();
        }
      }}
    >
      <BackLink href='/' />

      <StepHeading eyebrow='Before you join' title='A few ground rules.'>
        Four simple rules keep {site.name} friendly and safe for everyone.
      </StepHeading>

      <ul className='space-y-3'>
        {RULES.map(([title, description]) => (
          <li key={title} className='flex gap-3 rounded-2xl border border-white/8 bg-white/4 p-4'>
            <Check size={18} className='mt-0.5 shrink-0 text-mint-300' aria-hidden />
            <div>
              <div className='font-bold'>{title}</div>
              <div className='mt-1 text-sm leading-6 text-white/75'>{description}</div>
            </div>
          </li>
        ))}
      </ul>

      <div>
        <label
          className={`flex cursor-pointer items-start gap-3 rounded-2xl border bg-white/4 p-4 ${
            invalid ? 'border-danger/70' : 'border-white/8'
          }`}
        >
          <input
            id='accept-rules'
            type='checkbox'
            checked={accepted}
            onChange={(event) => {
              onAcceptedChange(event.target.checked);
              if (event.target.checked) setShowError(false);
            }}
            aria-invalid={invalid ? true : undefined}
            aria-describedby={invalid ? 'accept-rules-error' : undefined}
            className='mt-1 h-4 w-4 accent-brand-500'
          />
          <span className='text-sm leading-6 text-white/85'>I agree to follow these community rules.</span>
        </label>
        {invalid && (
          <p id='accept-rules-error' className='mt-2 text-sm text-danger'>
            Tick the box to agree to the rules before continuing.
          </p>
        )}
      </div>

      <button type='submit' className='primary-btn flex items-center justify-center gap-2'>
        Continue <ArrowRight size={18} aria-hidden />
      </button>
    </form>
  );
}
