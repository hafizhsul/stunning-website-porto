import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  HERO_DISCIPLINES,
  PROFILE,
  type DisciplineItem,
} from '../data/portfolioData';

interface HeroSectionProps {
  onSelectDiscipline: (discipline: DisciplineItem) => void;
}

export function HeroSection({ onSelectDiscipline }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const heroStageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 85, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 85, damping: 24 });

  const { scrollYProgress } = useScroll({
    target: heroStageRef,
    offset: ['start start', 'end start'],
  });
  const scrollGlowY = useTransform(scrollYProgress, [0, 1], [0, 26]);
  const scrollGlowScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const scrollPortraitY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const scrollPortraitScale = useTransform(scrollYProgress, [0, 1], [1.01, 1.07]);
  const scrollForegroundY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const scrollForegroundOpacity = useTransform(scrollYProgress, [0, 0.45, 1], [1, 1, 0.35]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * -16);
    rawY.set(ny * -6);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="home"
      className="bg-[#101014]/82 backdrop-blur-xl rounded-b-[28px] sm:rounded-b-[36px] lg:rounded-b-[48px] border-b border-white/[0.1]"
    >
      {/* Luminous Molten-Amber Hero Stage */}
      <div
        ref={heroStageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative overflow-hidden rounded-b-[28px] sm:rounded-b-[36px] lg:rounded-b-[48px] bg-[#E83204] min-h-[640px] sm:min-h-[690px] lg:min-h-[770px] flex flex-col justify-end shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]"
      >
        {/* Exact Sampled Studio Backdrop from Portrait (#F56504 / #FF4701 -> #FD3A00 -> #F1010E / #AF1110) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(108deg, #F56504 0%, #FF4701 26%, #FD3A00 54%, #EA2802 78%, #F1010E 100%)',
          }}
        />

        {/* Warm Left Amber Glow + Deep Lower Crimson Depth matching the Photo's Corner Falloff */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{
            ...(prefersReducedMotion ? {} : { y: scrollGlowY, scale: scrollGlowScale }),
            background:
              'radial-gradient(ellipse 58% 68% at 14% 52%, rgba(255, 118, 12, 0.55) 0%, rgba(255, 118, 12, 0) 70%), radial-gradient(ellipse 62% 70% at 92% 16%, rgba(241, 1, 14, 0.65) 0%, rgba(241, 1, 14, 0) 68%), radial-gradient(ellipse 70% 55% at 88% 96%, rgba(140, 12, 12, 0.72) 0%, rgba(140, 12, 12, 0) 70%), radial-gradient(ellipse 60% 50% at 10% 98%, rgba(160, 38, 4, 0.6) 0%, rgba(160, 38, 4, 0) 70%)',
          }}
        />

        {/* Hafizh's Background-Removed Transparent Cutout firmly anchored to Hero Base */}
        {!imageError && (
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { x: smoothX, y: smoothY }}
            className="pointer-events-none absolute inset-x-0 -bottom-8 top-12 sm:top-6 lg:top-4 flex items-end justify-center overflow-hidden"
          >
            <motion.img
              src={PROFILE.portraitImage}
              fetchPriority="high"
              alt={`Portrait of ${PROFILE.fullName}`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              style={{
                maskImage: `url(${PROFILE.portraitMask})`,
                maskSize: '100% 100%',
                maskRepeat: 'no-repeat',
                ...(prefersReducedMotion ? {} : { y: scrollPortraitY, scale: scrollPortraitScale }),
              }}
              className="max-md:translate-x-[24vw] h-[84%] sm:h-[93%] lg:h-[100%] w-auto max-w-none object-contain object-bottom origin-bottom select-none"
            />
          </motion.div>
        )}

        {/* Responsive Legibility Scrims: richer lower fade on mobile, airy studio glow on tablet/desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/18 via-transparent via-45% md:via-60% to-[#140504]/90 md:to-[#140504]/82"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#2A0406]/35"
        />

        {/* Ultra-Subtle Anti-Banding Film Grain */}
        <div
          aria-hidden="true"
          className="surface-grain pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
        />

        {/* Minimal Hero Foreground Content (balanced 2-column split from tablet md+ upward) */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { y: scrollForegroundY, opacity: scrollForegroundOpacity }
          }
          className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-6 md:px-10 pt-52 sm:pt-44 md:pt-32 lg:pt-36 pb-8 sm:pb-10 md:pb-12 will-change-transform"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-6 sm:gap-8 pb-10 sm:pb-14 md:pb-20 lg:pb-24">
            {/* Left Dominant Editorial Anchor */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-7"
            >
              <p className="text-sm sm:text-base md:text-lg font-medium text-white mb-2.5 sm:mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
                Hey, I&apos;m Hafizh,
              </p>
              <h1 className="font-display text-[clamp(2.75rem,11vw,5.6rem)] md:text-[clamp(3.1rem,6.2vw,5.6rem)] font-extrabold leading-[0.95] tracking-[-0.038em] text-white [text-wrap:balance] drop-shadow-[0_6px_28px_rgba(0,0,0,0.38)]">
                Software
                <br />
                Engineer
              </h1>
            </motion.div>

            {/* Right Minimal Statement */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-5 md:pl-6 lg:pl-12 md:pb-2 lg:pb-3"
            >
              <h2 className="font-display text-xl sm:text-2xl lg:text-[28px] font-bold leading-[1.18] tracking-[-0.02em] text-white [text-wrap:balance] drop-shadow-[0_4px_18px_rgba(0,0,0,0.35)]">
                Great software should feel effortless.
              </h2>
              <p className="mt-2.5 sm:mt-3 max-w-sm text-sm md:text-[15px] leading-relaxed text-zinc-100/85">
                Building web apps, mobile tools, and reliable IT systems from East Java.
              </p>
            </motion.div>
          </div>

          {/* Bottom 4-Column Minimal Interactive Discipline Index */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 md:gap-6 pt-4 border-t border-white/[0.12] md:border-t-0 md:pt-0"
          >
            {HERO_DISCIPLINES.map((item) => (
              <button
                key={item.index}
                type="button"
                onClick={() => onSelectDiscipline(item)}
                className="group rounded-2xl border border-transparent px-3 py-2.5 -mx-3 text-left transition-all duration-200 hover:border-white/15 hover:bg-white/[0.08] hover:backdrop-blur-md active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
              >
                <span className="block font-mono text-xs font-semibold tabular-nums text-[#FF7A45] mb-1 transition-transform duration-150 group-hover:translate-x-0.5">
                  {item.index}
                </span>
                <span className="block text-[13.5px] sm:text-sm md:text-[15px] font-medium text-white/90 group-hover:text-white transition-colors">
                  {item.title}
                </span>
              </button>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Minimal Organizations Strip */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 py-7 md:py-9">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-8">
          <p className="text-xs font-medium leading-snug text-zinc-400 lg:max-w-[180px]">
            Teams &amp; Programs I&apos;ve Worked With
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 items-center gap-x-6 sm:gap-x-8 gap-y-4 lg:gap-x-12">
            <div className="flex items-center gap-2 text-zinc-300/85 hover:text-white transition-colors">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-zinc-400"
              >
                <rect x="4" y="6" width="16" height="12" rx="2.5" stroke="currentColor" strokeWidth="2" />
                <path d="M4 12h16" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap">
                PT INKA
              </span>
            </div>

            <div className="flex items-center gap-2 text-zinc-300/85 hover:text-white transition-colors">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-zinc-400"
              >
                <path d="M12 3 21 8v8l-9 5-9-5V8l9-5Z" stroke="currentColor" strokeWidth="2" />
                <circle cx="12" cy="12" r="2.5" fill="currentColor" />
              </svg>
              <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap">
                Bangkit Academy
              </span>
            </div>

            <div className="flex items-center gap-2 text-zinc-300/85 hover:text-white transition-colors">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-zinc-400"
              >
                <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2" />
                <path d="M12 3.5a8.5 8.5 0 0 1 0 17V3.5Z" fill="currentColor" />
              </svg>
              <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap">
                Eforel InnoWorks
              </span>
            </div>

            <div className="flex items-center gap-2 text-zinc-300/85 hover:text-white transition-colors">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-zinc-400"
              >
                <path d="M5 4h14l-5.5 8L19 20H5l5.5-8L5 4Z" fill="currentColor" />
              </svg>
              <span className="font-display text-sm sm:text-[15px] font-semibold tracking-tight whitespace-nowrap">
                Kominfo Ngawi
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
