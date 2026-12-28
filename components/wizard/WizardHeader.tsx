import { ChevronLeft } from 'lucide-react';

const labels = ['Email', 'Verify', 'Profile', 'Location'];

export default function WizardHeader({ step, onBack }: { step: number; onBack: () => void }) {
  return (
    <div className='mb-8'>
      <button
        type='button'
        onClick={onBack}
        className='mb-5 inline-flex items-center gap-1 rounded-lg text-sm font-semibold text-white/75 hover:text-white'
      >
        <ChevronLeft size={16} aria-hidden />
        Back
      </button>
      <p className='mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-[.16em] text-white/70'>
        <span>Step {step} of 4</span>
        <span>{labels[step - 1]}</span>
      </p>
      {/* The text above already says where you are; the bar is decoration. */}
      <div className='h-1.5 overflow-hidden rounded-full bg-white/10' aria-hidden>
        <div
          className='h-full rounded-full bg-gradient-to-r from-brand-500 to-sun-400 transition-all duration-500'
          style={{ width: `${step * 25}%` }}
        />
      </div>
    </div>
  );
}
