'use client';

import { ArrowRight, CalendarCheck, MapPin, Users } from 'lucide-react';
import { useEffect, useRef } from 'react';
import Logo from '@/components/brand/Logo';
import { site } from '@/lib/site';

const plans = [
  { title: 'Board game night', meta: 'Fri · 7:30 pm · Koregaon Park', going: 6 },
  { title: 'Sunday run club', meta: 'Sun · 6:30 am · Baner Hill', going: 14 },
  { title: 'Open mic & chai', meta: 'Sat · 8 pm · FC Road', going: 9 },
];

const features = [
  ['Discover', 'Plans near you, every day.'],
  ['Join', 'One tap to say you’re in.'],
  ['Host', 'Start a plan in a minute.'],
  ['Stay in the loop', 'Never miss the group chat.'],
];

export default function LandingPage({
  onStart,
  focusHeading = false,
}: {
  onStart: () => void;
  /** True when returning from another screen, so keyboard users land on the heading. */
  focusHeading?: boolean;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focusHeading) heading.current?.focus();
  }, [focusHeading]);

  return (
    <section className='page landing-page flex items-center'>
      <div className='landing-hero grid w-full items-center gap-10 rounded-[32px] p-6 sm:p-10 lg:grid-cols-[1.05fr_.95fr] lg:p-12'>
        <div className='relative z-10 max-w-2xl'>
          <div className='mb-7'>
            <Logo />
          </div>
          <div className='landing-chip mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white/75'>
            <Users size={14} className='text-mint-300' aria-hidden />
            For adults 18+
          </div>
          <h1 ref={heading} tabIndex={-1} className='text-5xl outline-none font-extrabold leading-[1.02] tracking-[-.045em] sm:text-7xl'>
            Find your people.
            <span className='gradient-text block'>Make the plan.</span>
          </h1>
          <p className='mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg'>
            {site.name} turns “we should hang out sometime” into real plans with
            people nearby: game nights, run clubs, gigs and dinners.
          </p>
          <button
            type='button'
            onClick={onStart}
            className='primary-btn mt-8 flex max-w-sm items-center justify-center gap-2'
          >
            Get started <ArrowRight size={18} aria-hidden />
          </button>
          <div className='mt-6 flex flex-wrap gap-3 text-xs text-white/70'>
            <span className='landing-chip inline-flex items-center gap-2 rounded-full px-3 py-2'>
              <MapPin size={14} aria-hidden />
              Plans near you
            </span>
            <span className='landing-chip inline-flex items-center gap-2 rounded-full px-3 py-2'>
              <CalendarCheck size={14} aria-hidden />
              Free to join
            </span>
          </div>
          <p className='mt-5 text-xs leading-5 text-white/60'>
            {site.name} is a portfolio project by{' '}
            <a
              href={site.author.url}
              className='font-semibold text-white/80 underline underline-offset-2 hover:text-white'
            >
              {site.author.name}
            </a>
            . The plans and places shown are examples.
          </p>
        </div>

        {/* A preview of plans in the app; decorative, so the text is the description. */}
        <div className='landing-visual relative z-10 mx-auto w-full max-w-md rounded-[30px] p-5'>
          <div className='relative z-10 rounded-[25px] border border-white/8 bg-gradient-to-br from-brand-500/12 via-white/[.025] to-mint-400/10 p-6'>
            <div className='text-xs font-semibold tracking-[.2em] text-white/65 uppercase'>
              This week near you
            </div>
            <ul className='mt-4 space-y-3'>
              {plans.map((plan) => (
                <li
                  key={plan.title}
                  className='flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/5 px-4 py-3'
                >
                  <div>
                    <div className='text-sm font-bold'>{plan.title}</div>
                    <div className='mt-0.5 text-xs text-white/65'>{plan.meta}</div>
                  </div>
                  <span className='shrink-0 rounded-full bg-mint-400/15 px-2.5 py-1 text-xs font-semibold text-mint-300'>
                    {plan.going} going
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className='relative z-10 mt-3 grid grid-cols-2 gap-3'>
            {features.map(([title, description]) => (
              <div key={title} className='landing-mini-card rounded-2xl p-4'>
                <div className='text-sm font-bold'>{title}</div>
                <div className='mt-1 text-xs leading-5 text-white/65'>
                  {description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
