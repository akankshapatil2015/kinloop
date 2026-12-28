import BackLink from '@/components/ui/BackLink';
import { WIZARD_STEPS } from '@/lib/signup-flow';

export default function WizardHeader({ step, backHref }: { step: number; backHref: string }) {
  const total = WIZARD_STEPS.length;
  return (
    <div className='mb-8'>
      <BackLink href={backHref} className='mb-5' />
      <p className='mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-[.16em] text-white/70'>
        <span>
          Step {step} of {total}
        </span>
        <span>{WIZARD_STEPS[step - 1].label}</span>
      </p>
      {/* The text above already says where you are; the bar is decoration. */}
      <div className='h-1.5 overflow-hidden rounded-full bg-white/10' aria-hidden>
        <div
          className='h-full rounded-full bg-gradient-to-r from-brand-500 to-sun-400 transition-all duration-500'
          style={{ width: `${(step / total) * 100}%` }}
        />
      </div>
    </div>
  );
}
