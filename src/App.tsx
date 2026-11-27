import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { ScrollProgressBar } from './components/AppleMotion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FirstAidSection } from './components/FirstAidSection';
import { StudyGuideSection } from './components/StudyGuideSection';
import { StrokeCampaignSection } from './components/StrokeCampaignSection';
import { OralAndCommunitySection } from './components/OralAndCommunitySection';
import { Footer } from './components/Footer';
import { ChatBubble } from './components/ChatBubble';

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  // Initialize Apple-like silky smooth momentum scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <ScrollProgressBar />
      <Navbar onOpenChat={() => setChatOpen(true)} />

      <main>
        <HeroSection onOpenChat={() => setChatOpen(true)} />
        <FirstAidSection />
        <StudyGuideSection />
        <StrokeCampaignSection />
        <OralAndCommunitySection />
      </main>

      <Footer />
      <ChatBubble isOpen={chatOpen} onToggle={setChatOpen} />
    </div>
  );
}
