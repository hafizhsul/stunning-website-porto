import { useCallback, useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { ProcessAndProofSection } from './components/ProcessAndProofSection';
import { FooterSection } from './components/FooterSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactDrawer } from './components/ContactDrawer';
import { CommandPalette } from './components/CommandPalette';
import { ResumeModal } from './components/ResumeModal';
import { Toast } from './components/Toast';
import { copyToClipboard } from './utils/clipboard';
import {
  PROFILE,
  type CaseStudy,
  type DisciplineItem,
  type ProjectCategory,
} from './data/portfolioData';

const SECTION_IDS = ['home', 'about', 'work', 'experience'];

function AmbientGlowBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const leftOrbY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const leftOrbX = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const rightOrbY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const rightOrbX = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const bottomOrbY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const bottomOrbScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden print:hidden"
    >
      <motion.div
        className="absolute top-[28%] -left-[12%] h-[520px] w-[520px] rounded-full opacity-[0.14] blur-[140px] will-change-transform"
        style={{
          ...(prefersReducedMotion ? {} : { y: leftOrbY, x: leftOrbX }),
          background: 'radial-gradient(circle, #FF551A 0%, rgba(255, 85, 26, 0) 70%)',
        }}
      />
      <motion.div
        className="absolute top-[62%] -right-[10%] h-[560px] w-[560px] rounded-full opacity-[0.11] blur-[150px] will-change-transform"
        style={{
          ...(prefersReducedMotion ? {} : { y: rightOrbY, x: rightOrbX }),
          background: 'radial-gradient(circle, #EA2802 0%, rgba(234, 40, 2, 0) 72%)',
        }}
      />
      <motion.div
        className="absolute bottom-[-12%] left-[25%] h-[420px] w-[620px] rounded-full opacity-[0.09] blur-[140px] will-change-transform"
        style={{
          ...(prefersReducedMotion ? {} : { y: bottomOrbY, scale: bottomOrbScale }),
          background: 'radial-gradient(circle, #FF6B35 0%, rgba(255, 107, 53, 0) 72%)',
        }}
      />
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All Work');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [contactScope, setContactScope] = useState<string | undefined>(undefined);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Synchronize canonical link and absolute OpenGraph/Twitter URLs for SPA hosting
  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    const absoluteOgImage = `${window.location.origin}/og-card.png`;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const upsertMeta = (attr: 'property' | 'name', key: string, value: string) => {
      let meta = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attr, key);
        document.head.appendChild(meta);
      }
      meta.content = value;
    };

    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteOgImage);
    upsertMeta('name', 'twitter:image', absoluteOgImage);
  }, []);

  // Scroll-spy for active nav state
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  // Global Cmd/Ctrl + K Quick Jump shortcut
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSelectedCaseStudy(null);
        setContactOpen(false);
        setResumeOpen(false);
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenContact = useCallback((defaultScope?: string) => {
    setContactScope(defaultScope);
    setContactOpen(true);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const copied = await copyToClipboard(PROFILE.email);
    showToast(
      copied
        ? `Copied ${PROFILE.email}`
        : `Could not copy automatically. Email: ${PROFILE.email}`
    );
  }, [showToast]);

  const handleNavigateSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectDiscipline = (discipline: DisciplineItem) => {
    if (discipline.filterCategory) {
      setActiveCategory(discipline.filterCategory);
    }
    handleNavigateSection(discipline.targetSection);
  };

  const anyOverlayOpen =
    Boolean(selectedCaseStudy) || contactOpen || resumeOpen || commandOpen;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07070A] text-[#F4F4F5] print:bg-white print:text-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] inline-flex min-h-11 items-center rounded-full bg-[#FF551A] px-5 text-sm font-semibold text-[#09090B] shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Skip to main content
        </a>

        {/* Clean Obsidian Backdrop with Scroll-Drifting Ambient Glow Pools for Liquid Glass Refraction */}
        <AmbientGlowBackdrop />

        <div
          inert={anyOverlayOpen}
          className={resumeOpen ? 'print:hidden' : undefined}
        >
          <Navbar activeSection={activeSection} onOpenContact={handleOpenContact} />

          <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
            <HeroSection onSelectDiscipline={handleSelectDiscipline} />
            <AboutSection
              onOpenContact={handleOpenContact}
              onOpenResume={() => setResumeOpen(true)}
            />
            <SelectedWorksSection
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              onOpenCaseStudy={setSelectedCaseStudy}
            />
            <ProcessAndProofSection />
          </main>

          <div className="relative z-10">
            <FooterSection
              onOpenContact={handleOpenContact}
              onCopyEmail={handleCopyEmail}
              onOpenCommandPalette={() => setCommandOpen(true)}
              onOpenResume={() => setResumeOpen(true)}
            />
          </div>
        </div>

        <CaseStudyModal
          study={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
          onSelectStudy={setSelectedCaseStudy}
          onDiscussProject={(scope) => handleOpenContact(scope)}
        />

        <ContactDrawer
          isOpen={contactOpen}
          initialScope={contactScope}
          onClose={() => setContactOpen(false)}
          onNotify={showToast}
        />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          onNotify={showToast}
        />

        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          onNavigateSection={handleNavigateSection}
          onOpenCaseStudy={setSelectedCaseStudy}
          onOpenContact={handleOpenContact}
          onOpenResume={() => setResumeOpen(true)}
          onCopyEmail={handleCopyEmail}
        />

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
