'use client';

import { useState } from 'react';
import { Toaster } from 'sonner';
import LandingPage from './landing/LandingPage';
import TermsPage from './terms/TermsPage';
import SignupWizard from './wizard/SignupWizard';

type Screen = 'landing' | 'terms' | 'wizard';

export default function SignupExperience() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [accepted, setAccepted] = useState(false);
  // Only move focus after the first navigation, never on page load.
  const [navigated, setNavigated] = useState(false);
  const go = (next: Screen) => {
    setNavigated(true);
    setScreen(next);
  };

  return (
    <main className='app-shell'>
      <Toaster theme='dark' richColors position='top-center' />
      {screen === 'landing' && <LandingPage onStart={() => go('terms')} focusHeading={navigated} />}
      {screen === 'terms' && (
        <TermsPage
          accepted={accepted}
          setAccepted={setAccepted}
          onBack={() => go('landing')}
          onContinue={() => go('wizard')}
        />
      )}
      {screen === 'wizard' && <SignupWizard onExit={() => go('terms')} />}
    </main>
  );
}
