'use client';

import { useRef, type ReactNode } from 'react';
import { useFocusOnArrival } from '@/lib/use-focus-on-arrival';

/**
 * The heading of a screen in the flow. Focus moves to it when you arrive at
 * the screen, so keyboard and screen-reader users land at the top of the new
 * step instead of on <body>, and hear its title.
 */
export default function StepHeading({
  eyebrow,
  title,
  children,
  autoFocus = true,
  descriptionId,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  autoFocus?: boolean;
  /** Lets a control point at the description with aria-describedby. */
  descriptionId?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useFocusOnArrival(ref, autoFocus);

  return (
    <div>
      <p className='mb-3 text-xs font-bold uppercase tracking-[.2em] text-brand-300'>{eyebrow}</p>
      <h1 ref={ref} tabIndex={-1} className='text-3xl font-extrabold outline-none sm:text-4xl'>
        {title}
      </h1>
      {children && <div id={descriptionId} className='mt-3 text-sm leading-6 text-muted'>{children}</div>}
    </div>
  );
}
