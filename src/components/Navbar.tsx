import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  activeSection: string;
  onOpenContact: (defaultScope?: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'experience', label: 'Experience', href: '#experience' },
];

export function Navbar({ activeSection, onOpenContact }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsCompactViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollY, scrollYProgress } = useScroll();

  // Continuous 0 -> 1 morph progress over the first 150px of scroll
  const rawMorph = useTransform(scrollY, [0, 150], [0, 1], { clamp: true });
  const morph = useSpring(rawMorph, {
    stiffness: prefersReducedMotion ? 1000 : 210,
    damping: prefersReducedMotion ? 100 : 30,
    mass: 0.65,
  });

  // Scroll reading progress rail along the bottom rim of the floating glass capsule
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  // Responsive, zero-snap geometric & optical transforms
  const floatY = useTransform(morph, [0, 1], [0, isCompactViewport ? 12 : 16]);
  const containerMaxWidth = useTransform(morph, [0, 1], [1280, 900]);
  const barHeight = useTransform(morph, [0, 1], [isCompactViewport ? 68 : 84, isCompactViewport ? 54 : 58]);
  const barPaddingLeft = useTransform(morph, [0, 1], [isCompactViewport ? 10 : 36, isCompactViewport ? 18 : 24]);
  const barPaddingRight = useTransform(morph, [0, 1], [isCompactViewport ? 10 : 36, 8]);
  const glassOpacity = useTransform(morph, [0.04, 0.85], [0, 1], { clamp: true });
  const glassScale = useTransform(morph, [0, 1], [1.015, 1]);
  const dividerOpacity = useTransform(morph, [0.35, 0.95], [0, 1], { clamp: true });
  const lensOpacity = useTransform(morph, [0.3, 0.95], [0, 1], { clamp: true });
  const railOpacity = useTransform(morph, [0.65, 1], [0, 0.9], { clamp: true });
  // Smoothly glides nav links from right-docked (next to CTA) to centered inside capsule
  const rightSpacerGrow = useTransform(morph, [0, 1], [0.001, 1]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
      {/* Tap-outside dim backdrop when mobile sheet is open */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setMobileMenuOpen(false)}
            className="pointer-events-auto fixed inset-0 bg-black/45 backdrop-blur-[2px] md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Continuously morphing bar: wide transparent docked -> centered Liquid Glass capsule */}
      <motion.div
        style={{
          y: floatY,
          maxWidth: containerMaxWidth,
          height: barHeight,
          paddingLeft: barPaddingLeft,
          paddingRight: barPaddingRight,
        }}
        className="pointer-events-auto relative z-10 mx-auto flex w-full items-center rounded-full will-change-transform"
      >
        {/* Dedicated Liquid Glass Capsule Backdrop (pure GPU opacity + scale, zero blur pop) */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: glassOpacity, scale: glassScale }}
          className="pointer-events-none absolute inset-0 rounded-full liquid-glass-nav overflow-hidden"
        >
          {/* Specular Top Edge Highlight */}
          <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          {!prefersReducedMotion && (
            <motion.div
              style={{ scaleX, opacity: railOpacity }}
              className="pointer-events-none absolute bottom-0 left-6 right-6 h-[1.5px] origin-left bg-gradient-to-r from-white/30 via-[#FF6B35] to-white/60"
            />
          )}
        </motion.div>

        {/* Zone 1: Brand Wordmark + smoothly fading optical hairline divider */}
        <div className="relative z-10 flex items-center gap-4 lg:gap-5 shrink-0">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="inline-flex min-h-11 items-center font-display text-[15px] sm:text-base md:text-[17px] font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] rounded-sm"
          >
            Hafizh Sulthan
          </a>
          <motion.span
            aria-hidden="true"
            style={{ opacity: dividerOpacity }}
            className="hidden md:block h-4 w-px bg-white/25 shrink-0"
          />
        </div>

        {/* Flexible Left Spacer */}
        <div className="flex-1 min-w-3" aria-hidden="true" />

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="relative z-10 hidden md:flex items-center gap-1 lg:gap-1.5 text-[13px] lg:text-[13.5px] font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`relative inline-flex min-h-11 items-center rounded-full px-3 lg:px-3.5 py-2 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] ${
                  isActive ? 'text-white' : 'text-white/80 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-glass-lens"
                    style={{ opacity: lensOpacity }}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full liquid-glass-lens"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Smoothly Growing Right Spacer: 0 at top (docked right next to CTA) -> 1 when scrolled (centered nav) */}
        <motion.div
          aria-hidden="true"
          style={{ flexGrow: rightSpacerGrow }}
          className="hidden md:block min-w-4 lg:min-w-6"
        />

        {/* Zone 3: Crisp white pill CTA with orange arrow circle + Mobile Menu trigger */}
        <div className="relative z-10 flex items-center gap-2 shrink-0">
          <MagneticButton className="hidden sm:inline-flex" strength={4.5}>
            <button
              type="button"
              onClick={() => onOpenContact()}
              className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-white pl-4 pr-1.5 text-[13px] font-semibold text-[#09090B] shadow-[0_6px_24px_rgba(0,0,0,0.24)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
            >
              <span>Get in touch</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF551A] text-[#09090B] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full liquid-glass-subtle text-white hover:bg-white/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Floating Liquid Glass Sheet */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto relative z-10 md:hidden mx-auto mt-5 max-w-[540px] rounded-3xl liquid-glass-modal p-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`flex h-12 items-center justify-between rounded-2xl px-4 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] ${
                      isActive
                        ? 'liquid-glass-lens text-white'
                        : 'text-zinc-200 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="mt-2.5 inline-flex h-12 items-center justify-between rounded-full bg-white pl-5 pr-1.5 text-sm font-semibold text-[#09090B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
              >
                <span>Get in touch</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF551A] text-[#09090B]">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
