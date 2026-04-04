/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LandingView } from './components/LandingView';
import { WatchView } from './components/WatchView';
import { FreeGiftView } from './components/FreeGiftView';
import { AffiliateView } from './components/AffiliateView';
import { AboutView } from './components/AboutView';
import { MissionView } from './components/MissionView';
import { TermsView } from './components/TermsView';
import { PrivacyView } from './components/PrivacyView';
import { CookieBanner, ExitPopup, TrailerModal } from './components/Shared';

type ViewState = 'landing' | 'watch' | 'freegift' | 'affiliate' | 'about' | 'mission' | 'terms' | 'privacy';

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
      if (e.clientY < 10 && !hasExited && !isSubmitted && (view === 'landing' || view === 'watch')) {
        setShowExitPopup(true);
        setHasExited(true);
      }
    };

    document.addEventListener('mousemove', handleMouseLeave);

    // Capture affiliate reference from URL
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref');
    if (ref) {
      localStorage.setItem('wmg_affiliate_ref', ref);
      
      // Notify backend of the click
      import('axios').then(axios => {
        axios.default.post('/api/affiliate/track-click', { affiliateId: ref })
          .catch(err => console.error('Failed to log click:', err));
      });

      // Clean up URL without refresh
      const newUrl = window.location.origin + window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
    }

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
            onFreeGift={() => setView('freegift')} 
            onAffiliate={() => setView('affiliate')} 
          />
        );
      case 'freegift':
        return (
          <FreeGiftView 
            onBack={() => setView('watch')} 
            onAffiliate={() => setView('affiliate')}
          />
        );
      case 'affiliate':
        return <AffiliateView onBack={() => setView('watch')} />;
      case 'about':
        return <AboutView onBack={() => setView('landing')} />;
      case 'mission':
        return <MissionView onBack={() => setView('landing')} />;
      case 'terms':
        return <TermsView onBack={() => setView('landing')} />;
      case 'privacy':
        return <PrivacyView onBack={() => setView('landing')} />;
      default:
        return (
          <LandingView 
            email={email}
            setEmail={setEmail}
            isSubmitted={isSubmitted}
            onSubmit={handleSubmit}
            onShowTrailer={() => setShowTrailer(true)}
            onViewChange={(v) => setView(v as ViewState)}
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
        onFreeGift={() => {
          setView('freegift');
          setShowExitPopup(false);
        }}
        onClose={() => setShowExitPopup(false)} 
      />
      
      <TrailerModal 
        show={showTrailer} 
        onClose={() => setShowTrailer(false)} 
      />
    </>
  );
}
