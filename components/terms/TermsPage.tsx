'use client';

import { ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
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
  setAccepted,
  onBack,
  onContinue,
}: {
  accepted: boolean;
  setAccepted: (value: boolean) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  const [showError, setShowError] = useState(false);

  return (
    <section className='page flex items-center justify-center'>
      <form
        noValidate
        className='glass step-enter w-full max-w-xl space-y-6 rounded-[30px] p-6 sm:p-9'
        onSubmit={(event) => {
          event.preventDefault();
          if (accepted) onContinue();
          else {
            setShowError(true);
            document.getElementById('accept-rules')?.focus();
          }
        }}
      >
        <button
          type='button'
          onClick={onBack}
          className='inline-flex items-center gap-1 rounded-lg text-sm font-semibold text-white/75 hover:text-white'
        >
          <ChevronLeft size={17} aria-hidden />
          Back
        </button>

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
              showError && !accepted ? 'border-danger/70' : 'border-white/8'
            }`}
          >
            <input
              id='accept-rules'
              type='checkbox'
              checked={accepted}
              onChange={(event) => {
                setAccepted(event.target.checked);
                if (event.target.checked) setShowError(false);
              }}
              aria-invalid={showError && !accepted ? true : undefined}
              aria-describedby={showError && !accepted ? 'accept-rules-error' : undefined}
              className='mt-1 h-4 w-4 accent-brand-500'
            />
            <span className='text-sm leading-6 text-white/85'>I agree to follow these community rules.</span>
          </label>
          {showError && !accepted && (
            <p id='accept-rules-error' className='mt-2 text-sm text-danger'>
              Tick the box to agree to the rules before continuing.
            </p>
          )}
        </div>

        <button type='submit' className='primary-btn flex items-center justify-center gap-2'>
          Continue <ArrowRight size={18} aria-hidden />
        </button>
      </form>
    </section>
  );
}
