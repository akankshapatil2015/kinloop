'use client';

import { usePathname } from 'next/navigation';
import { useEffect, type RefObject } from 'react';

let firstPath: string | null = null;
let hasNavigated = false;

/**
 * Moves focus to `ref` when the user arrives here by moving through the app,
 * so keyboard and screen-reader users start at the top of the new screen.
 * It does nothing on the first page load, where the browser's focus is right.
 */
export function useFocusOnArrival(ref: RefObject<HTMLElement | null>, enabled = true) {
  const pathname = usePathname();
  useEffect(() => {
    firstPath ??= pathname;
    if (pathname !== firstPath) hasNavigated = true;
    if (enabled && hasNavigated) ref.current?.focus();
  }, [pathname, enabled, ref]);
}
