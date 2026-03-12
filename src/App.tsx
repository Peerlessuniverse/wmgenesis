/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LandingView } from './components/LandingView';
import { WatchView } from './components/WatchView';
import { DonateView } from './components/DonateView';
import { AffiliateView } from './components/AffiliateView';
import { CookieBanner, ExitPopup, TrailerModal } from './components/Shared';

type ViewState = 'landing' | 'watch' | 'donate' | 'affiliate';

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [hasExited, setHasExited] = useState(false);

  useEffect(() => {
    // Check cookie consent
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setShowCookieBanner(true);
    }

    // Exit intent detection
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 10 && !hasExited && !isSubmitted && view === 'landing') {
        setShowExitPopup(true);
        setHasExited(true);
      }
    };

    document.addEventListener('mousemove', handleMouseLeave);
    return () => document.removeEventListener('mousemove', handleMouseLeave);
  }, [hasExited, isSubmitted, view]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
      setShowExitPopup(false);
      // Switch to watch page
      setTimeout(() => {
        setView('watch');
        window.scrollTo(0, 0);
      }, 800);
    }
  };

  const acceptCookies = () => {
    localStorage.setItem('cookie-consent', 'true');
    setShowCookieBanner(false);
  };

  const renderView = () => {
    switch (view) {
      case 'watch':
        return (
          <WatchView 
            onDonate={() => setView('donate')} 
            onAffiliate={() => setView('affiliate')} 
          />
        );
      case 'donate':
        return (
          <DonateView 
            onBack={() => setView('watch')} 
            onAffiliate={() => setView('affiliate')}
          />
        );
      case 'affiliate':
        return <AffiliateView onBack={() => setView('watch')} />;
      default:
        return (
          <LandingView 
            email={email}
            setEmail={setEmail}
            isSubmitted={isSubmitted}
            onSubmit={handleSubmit}
            onShowTrailer={() => setShowTrailer(true)}
          />
        );
    }
  };

  return (
    <>
      {renderView()}
      
      <CookieBanner 
        show={showCookieBanner} 
        onAccept={acceptCookies} 
        onClose={() => setShowCookieBanner(false)} 
      />
      
      <ExitPopup 
        show={showExitPopup} 
        email={email} 
        setEmail={setEmail} 
        onSubmit={handleSubmit} 
        onClose={() => setShowExitPopup(false)} 
      />
      
      <TrailerModal 
        show={showTrailer} 
        onClose={() => setShowTrailer(false)} 
      />
    </>
  );
}
