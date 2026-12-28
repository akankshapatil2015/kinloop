'use client';

import { useSyncExternalStore } from 'react';
import type { SignupProgress } from '@/lib/signup-flow';
import { emptySignupData } from '@/types/signup';

/**
 * Signup progress for this browser tab. It lives in sessionStorage, so a
 * refresh or the Back button keeps your place, and it is gone when the tab
 * closes.
 */
const STORAGE_KEY = 'kinloop.signup';

export const initialProgress: SignupProgress = {
  acceptedRules: false,
  emailVerified: false,
  complete: false,
  data: emptySignupData,
};

let progress: SignupProgress | null = null;
const listeners = new Set<() => void>();

function load(): SignupProgress {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null');
    if (saved && typeof saved === 'object') {
      return { ...initialProgress, ...saved, data: { ...emptySignupData, ...saved.data } };
    }
  } catch {
    // Storage blocked or the saved value is damaged: start again.
  }
  return initialProgress;
}

function getSnapshot(): SignupProgress {
  progress ??= load();
  return progress;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function updateProgress(change: Partial<SignupProgress>) {
  progress = { ...getSnapshot(), ...change };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Still works for this page view without storage.
  }
  listeners.forEach((listener) => listener());
}

export function resetProgress() {
  updateProgress(initialProgress);
}

/** Null on the server and during hydration, because storage is browser-only. */
export function useSignupProgress(): SignupProgress | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
