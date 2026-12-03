import { lazy, Suspense, useEffect, useState } from 'react';
import { LazyMotion } from 'framer-motion';

const loadMotionFeatures = () =>
  import('./lib/motionFeatures').then((mod) => mod.default);
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { TrustSection } from './components/TrustSection';
import { Practice } from './components/Practice';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import type { ActiveModal } from './components/Modals';
import { SECTION_IDS } from './data/siteData';
import { LanguageProvider } from './i18n/LanguageProvider';

const Modals = lazy(() =>
  import('./components/Modals').then((mod) => ({ default: mod.Modals }))
);

export function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [modal, setModal] = useState<ActiveModal>(null);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const handleScroll = () => {
      if (window.scrollY < 220) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 220) {
          setActiveSection('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const openConsultation = (preselectedServiceId?: string) => {
    setModal({ type: 'consultation', preselectedServiceId });
  };

  return (
    <LanguageProvider>
    <LazyMotion features={loadMotionFeatures} strict>
    <div className="min-h-screen bg-[#F7F6F3] text-[#171717] flex flex-col">
      <Header
        activeSection={activeSection}
        onOpenConsultation={() => openConsultation()}
      />

      <main className="flex-1">
        <Hero
          onOpenConsultation={() => openConsultation()}
          onOpenWorkModal={() => setModal({ type: 'work' })}
        />
        <About onOpenWorkModal={() => setModal({ type: 'work' })} />
        <Services
          onSelectService={(service) =>
            setModal({ type: 'service', service })
          }
          onOpenConsultation={() => openConsultation()}
        />
        <TrustSection />
        <Practice
          onSelectCase={(practiceCase) =>
            setModal({ type: 'case', practiceCase })
          }
          onOpenConsultation={() => openConsultation()}
        />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <Suspense fallback={null}>
        <Modals
          modal={modal}
          onClose={() => setModal(null)}
          onSwitchToConsultation={(serviceId) => openConsultation(serviceId)}
        />
      </Suspense>
    </div>
    </LazyMotion>
    </LanguageProvider>
  );
}

export default App;
