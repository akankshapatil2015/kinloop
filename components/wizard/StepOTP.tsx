'use client';

import { ArrowRight, RotateCcw } from 'lucide-react';
import { useEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';
import Spinner from '@/components/ui/Spinner';
import StepHeading from '@/components/ui/StepHeading';
import type { RequestResult } from './SignupWizard';

const LENGTH = 6;
const RESEND_AFTER_SECONDS = 30;
const empty = () => Array<string>(LENGTH).fill('');

export default function StepOTP({
  email,
  onVerify,
  onResend,
}: {
  email: string;
  onVerify: (code: string) => Promise<RequestResult>;
  onResend: () => Promise<RequestResult>;
}) {
  const [digits, setDigits] = useState(empty);
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [countdown, setCountdown] = useState(RESEND_AFTER_SECONDS);
  const boxes = useRef<Array<HTMLInputElement | null>>([]);
  // A ref, not state: typing the last digit and clicking Verify can happen in
  // the same tick, before a state update would be visible.
  const inFlight = useRef(false);

  // Start in the first box: people expect to type the code straight away.
  useEffect(() => {
    boxes.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setTimeout(() => setCountdown((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [countdown]);

  const focusBox = (index: number) => boxes.current[Math.max(0, Math.min(LENGTH - 1, index))]?.focus();

  const verify = async (code: string) => {
    if (inFlight.current) return;
    if (code.length !== LENGTH) {
      setError(`Enter all ${LENGTH} digits of the code.`);
      focusBox(code.length);
      return;
    }
    inFlight.current = true;
    setVerifying(true);
    setError(null);
    const failure = await onVerify(code);
    inFlight.current = false;
    setVerifying(false);
    if (failure) {
      // Start again from the first box rather than editing a wrong code digit by digit.
      setError(failure);
      setDigits(empty());
      focusBox(0);
    }
  };

  /** Puts digits into the boxes starting at `from`; used for typing, pasting and autofill. */
  const fill = (from: number, text: string) => {
    const incoming = text.replace(/\D/g, '').slice(0, LENGTH - from).split('');
    if (incoming.length === 0) return;
    const next = [...digits];
    incoming.forEach((digit, offset) => (next[from + offset] = digit));
    setDigits(next);
    setError(null);
    const code = next.join('');
    if (code.length === LENGTH && !next.includes('')) void verify(code);
    else focusBox(from + incoming.length);
  };

  const onKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      event.preventDefault();
      const next = [...digits];
      next[index - 1] = '';
      setDigits(next);
      focusBox(index - 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusBox(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusBox(index + 1);
    }
  };

  const onPaste = (index: number, event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    fill(index, event.clipboardData.getData('text'));
  };

  const resend = async () => {
    setResending(true);
    setError(null);
    const failure = await onResend();
    setResending(false);
    if (failure) setError(failure);
    else {
      setDigits(empty());
      setCountdown(RESEND_AFTER_SECONDS);
      focusBox(0);
    }
  };

  return (
    <form
      noValidate
      className='step-enter space-y-7'
      onSubmit={(event) => {
        event.preventDefault();
        void verify(digits.join(''));
      }}
    >
      <StepHeading eyebrow='Almost there' title='Check your email.' autoFocus={false} descriptionId='otp-sent'>
        We sent a {LENGTH}-digit code to <strong className='font-semibold text-white'>{email}</strong>.
      </StepHeading>

      <div>
        <p id='otp-label' className='mb-3 text-sm font-semibold text-white/90'>
          Verification code
        </p>
        <div
          role='group'
          aria-labelledby='otp-label'
          aria-describedby={error ? 'otp-sent otp-error' : 'otp-sent'}
          className='flex justify-between gap-2'
        >
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(element) => {
                boxes.current[index] = element;
              }}
              className={`otp-input ${error ? 'input-error' : ''}`}
              value={digit}
              // Phones offer the code from the SMS or email on the first box.
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              inputMode='numeric'
              pattern='[0-9]*'
              aria-label={`Digit ${index + 1} of ${LENGTH}`}
              aria-invalid={error ? true : undefined}
              readOnly={verifying}
              onChange={(event) => {
                const value = event.target.value;
                if (value === '') {
                  const next = [...digits];
                  next[index] = '';
                  setDigits(next);
                } else {
                  // Autofill can drop the whole code into one box; spread it out.
                  fill(index, value.length > 1 && digit ? value.replace(digit, '') : value);
                }
              }}
              onKeyDown={(event) => onKeyDown(index, event)}
              onPaste={(event) => onPaste(index, event)}
              onFocus={(event) => event.target.select()}
            />
          ))}
        </div>
        <div role='alert'>
          {error && (
            <p id='otp-error' className='mt-3 text-sm text-danger'>
              {error}
            </p>
          )}
        </div>
      </div>

      <button type='submit' disabled={verifying} className='primary-btn flex items-center justify-center gap-2'>
        {verifying ? (
          <>
            <Spinner />
            Checking code…
          </>
        ) : (
          <>
            Verify <ArrowRight size={18} aria-hidden />
          </>
        )}
      </button>

      <div className='text-center text-sm'>
        {countdown > 0 ? (
          <p className='text-white/75'>
            Didn’t get it? You can resend in <span className='tabular-nums'>{countdown}</span>s
          </p>
        ) : (
          <button
            type='button'
            onClick={resend}
            disabled={resending}
            className='inline-flex items-center gap-2 rounded-lg font-semibold text-brand-300 hover:text-brand-200'
          >
            {resending ? (
              <>
                <Spinner />
                Sending…
              </>
            ) : (
              <>
                <RotateCcw size={15} aria-hidden />
                Resend code
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
