import { site } from '@/lib/site';

/** The Kinloop mark: two linked rings, for people joining the same plan. */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox='0 0 32 32' aria-hidden='true'>
      <defs>
        <linearGradient id='kinloop-mark' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='#ff6b4a' />
          <stop offset='1' stopColor='#ffc15e' />
        </linearGradient>
      </defs>
      <rect width='32' height='32' rx='9' fill='url(#kinloop-mark)' />
      <circle cx='12.5' cy='16' r='5.5' fill='none' stroke='#1b0d08' strokeWidth='2.6' />
      <circle cx='19.5' cy='16' r='5.5' fill='none' stroke='#1b0d08' strokeWidth='2.6' />
    </svg>
  );
}

export default function Logo() {
  return (
    <div className='flex items-center gap-3'>
      <LogoMark />
      <div>
        <div className='text-lg font-extrabold tracking-tight'>{site.name}</div>
        <div className='text-[11px] font-medium tracking-[.2em] text-white/60 uppercase'>
          Meet up · Make plans
        </div>
      </div>
    </div>
  );
}
