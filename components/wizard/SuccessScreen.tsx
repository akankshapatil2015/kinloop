import { Check, Compass, Sparkles } from 'lucide-react';
import { site } from '@/lib/site';
export default function SuccessScreen({
  name,
  onRestart,
}: {
  name: string;
  onRestart: () => void;
}) {
  return (
    <div className='step-enter py-8 text-center'>
      <div className='mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-sun-400 shadow-2xl shadow-brand-500/20'>
        <Check size={38} strokeWidth={3} className='text-ink' aria-hidden />
      </div>
      <div className='mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-brand-200'>
        <Sparkles size={14} />
        You’re in!
      </div>
      <h2 className='text-3xl font-extrabold sm:text-4xl'>
        Welcome to the loop{name ? `, ${name}` : ''}.
      </h2>
      <p className='mx-auto mt-4 max-w-md text-sm leading-6 text-muted'>
        Your profile is ready. Now let’s find your people, discover plans and
        make some memories.
      </p>
      <button className='primary-btn mx-auto mt-8 flex max-w-sm items-center justify-center gap-2'>
        <Compass size={18} />
        Explore {site.name}
      </button>
      <button
        onClick={onRestart}
        className='secondary-btn mt-3 w-full font-semibold'
      >
        Start over
      </button>
    </div>
  );
}
