import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CollaborateSection } from './components/CollaborateSection';
import { CraftStackSection } from './components/CraftStackSection';
import { FeaturedWorksSection } from './components/FeaturedWorksSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import {
  PortfolioModal,
  type ActivePortfolioModal,
} from './components/PortfolioModal';

export default function App() {
  const [modal, setModal] = useState<ActivePortfolioModal>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('victor-yk-theme') === 'dark';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('victor-yk-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDark]);

  return (
    <div className="min-h-screen w-full finflo-paper-surface text-[#1D1508] dark:text-[#FAF7F0] overflow-x-clip transition-colors duration-200">
      <HeroSection
        onOpenContact={() => setModal({ type: 'contact' })}
        onOpenProject={(project) => setModal({ type: 'project', project })}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main>
        <FeaturedWorksSection
          onOpenProject={(project) => setModal({ type: 'project', project })}
        />
        <AboutSection />
        <CraftStackSection />
        <CollaborateSection
          onOpenContact={() => setModal({ type: 'contact' })}
          onOpenNote={(note) => setModal({ type: 'note', note })}
          onOpenResume={() => setModal({ type: 'resume' })}
        />
      </main>

      <FooterSection
        onOpenContact={() => setModal({ type: 'contact' })}
        onOpenResume={() => setModal({ type: 'resume' })}
      />

      <PortfolioModal
        modal={modal}
        onClose={() => setModal(null)}
        onSwitchToContact={() => setModal({ type: 'contact' })}
      />
    </div>
  );
}
