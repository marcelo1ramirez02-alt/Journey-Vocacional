import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OnboardingForm from './components/OnboardingForm';
import RoadmapView from './components/RoadmapView';
import ComparisonCards from './components/ComparisonCards';
import ValueProps from './components/ValueProps';
import BetaForm from './components/BetaForm';
import Footer from './components/Footer';
import CornerCuts from './components/CornerCuts';
import { OnboardingData } from './types';
import { Sparkles } from 'lucide-react';
import LocomotiveScroll from 'locomotive-scroll';
import { saveVocationalSessionToSupabase } from './lib/supabaseClient';

export default function App() {
  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(false);
  const [onboardingData, setOnboardingData] = useState<OnboardingData | null>(null);
  const [onboardingActive, setOnboardingActive] = useState<boolean>(false);
  const [registeredCount, setRegisteredCount] = useState<number>(148);

  // Initialize Locomotive Scroll & sync data
  useEffect(() => {
    const scroll = new LocomotiveScroll({
      lenisOptions: {
        wrapper: window,
        content: document.documentElement,
        lerp: 0.1,
        duration: 1.2,
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      }
    });

    const savedLeads = localStorage.getItem('journey_beta_leads');
    if (savedLeads) {
      try {
        const leads = JSON.parse(savedLeads);
        if (Array.isArray(leads)) {
          setRegisteredCount(148 + leads.length);
        }
      } catch (e) {
        console.error(e);
      }
    }
    
    // Check if user already completed vocational orientation previously to keep state
    const savedProfile = localStorage.getItem('journey_user_profile');
    if (savedProfile) {
      try {
        const profile = JSON.parse(savedProfile);
        if (profile && Array.isArray(profile.recommendedPaths) && profile.recommendedPaths.length > 0) {
          setOnboardingData(profile);
          setOnboardingCompleted(true);
        }
      } catch (e) {
        console.error(e);
      }
    }

    return () => {
      scroll.destroy();
    };
  }, []);

  const handleStartOnboarding = () => {
    setOnboardingActive(true);
    const element = document.getElementById('onboarding-anchor');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      setTimeout(() => {
        const retryElement = document.getElementById('onboarding-anchor');
        retryElement?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  const handleOnboardingSubmit = (data: OnboardingData) => {
    setOnboardingData(data);
    setOnboardingCompleted(true);
    setOnboardingActive(false);
    localStorage.setItem('journey_user_profile', JSON.stringify(data));
    
    // Save anonymous vocational session to Supabase (`vocational_sessions`)
    saveVocationalSessionToSupabase(data);

    setRegisteredCount((prev) => prev + 1);

    // Smooth scroll to top to see their 3 Recommended Paths ("Mesa de Decisión") + Roadmap immediately
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateOnboardingData = (updated: OnboardingData) => {
    setOnboardingData(updated);
    localStorage.setItem('journey_user_profile', JSON.stringify(updated));
  };

  const handleResetProfile = () => {
    setOnboardingCompleted(false);
    setOnboardingActive(true);
    setOnboardingData(null);
    localStorage.removeItem('journey_user_profile');
    setTimeout(() => {
      document.getElementById('onboarding-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-charcoal font-sans selection:bg-brand-blue selection:text-white">
      <Analytics />
      <SpeedInsights />
      
      {/* Navbar header */}
      <Navbar 
        onStartOnboarding={handleStartOnboarding} 
        onScrollToSection={handleScrollToSection}
        registeredCount={registeredCount}
      />

      {/* Main Container */}
      <main className="pb-12">
        
        {/* Dynamic upper viewport switcher */}
        {!onboardingCompleted ? (
          <>
            {/* Standard Landing Hero view */}
            <Hero 
              onStartOnboarding={handleStartOnboarding} 
              onExploreCaminos={() => handleScrollToSection('comparador')}
            />

            {/* Conversational Vocational Orientator Wizard Portal */}
            <div id="onboarding-anchor" className="scroll-mt-20 py-8 px-4 max-w-7xl mx-auto">
              {onboardingActive && (
                <div className="py-8">
                  <div className="text-center max-w-3xl mx-auto mb-8 bg-white border-2 border-brand-charcoal p-6 sm:p-8 shadow-[6px_6px_0px_rgba(51,49,51,1)] relative overflow-hidden">
                    <CornerCuts size={12} color="text-brand-bg" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-blue bg-brand-light-blue border border-brand-blue/30 px-3 py-1 inline-flex items-center gap-1.5 font-mono">
                      <Sparkles className="h-3.5 w-3.5 text-brand-blue animate-spin" style={{ animationDuration: '3s' }} />
                      [ ORIENTADOR VOCACIONAL ]
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black uppercase text-brand-charcoal mt-3">
                      Conversa en vivo con el Orientador IA para descubrir tu camino
                    </h2>
                    <p className="text-brand-charcoal/70 text-xs sm:text-sm mt-2 font-medium">
                      Identificamos tus fortalezas e intereses y te mostramos tus caminos recomendados en una <strong>Mesa de Decisión lado a lado</strong> con costos, requisitos y puestos laborales reales.
                    </p>
                  </div>

                  <OnboardingForm 
                    onSubmit={handleOnboardingSubmit} 
                    onCancel={() => setOnboardingActive(false)}
                  />
                </div>
              )}
            </div>
          </>
        ) : (
          /* Decision Table ("Mesa de Decisión") + Interactive Career & Job Positions Roadmap View */
          <div className="pt-10 scroll-mt-20">
            <RoadmapView 
              onboardingData={onboardingData!} 
              onUpdateOnboardingData={handleUpdateOnboardingData}
              onReset={handleResetProfile}
            />
          </div>
        )}

        {/* Section 4: Catálogo Oficial de 40 Carreras y Programas Técnicos */}
        <ComparisonCards onSelectCareerForOnboarding={handleStartOnboarding} />

        {/* Section 5: Propuesta de valor vocacional */}
        <ValueProps />

        {/* Section 6: Sección de validación CTA para estudiantes y familias */}
        <BetaForm 
          onGenerateRoadmap={handleStartOnboarding} 
          registeredCount={registeredCount}
        />

      </main>

      {/* Section 7: Footer */}
      <Footer 
        onScrollToSection={handleScrollToSection} 
        onStartOnboarding={handleStartOnboarding}
      />

    </div>
  );
}
