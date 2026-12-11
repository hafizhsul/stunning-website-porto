import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Command, Copy } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { ScrollGlassGlint } from './ScrollGlassGlint';

interface FooterSectionProps {
  onOpenContact: (defaultScope?: string) => void;
  onCopyEmail: () => void;
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

function formatWibTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function FooterSection({
  onOpenContact,
  onCopyEmail,
  onOpenCommandPalette,
  onOpenResume,
}: FooterSectionProps) {
  const [localTime, setLocalTime] = useState<string>(() => formatWibTime());
  const ctaCardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const syncTime = () => setLocalTime(formatWibTime());
    syncTime();
    const timer = window.setInterval(syncTime, 15000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 pt-6 pb-10 sm:pb-12">
      {/* Liquid Glass Closing Stage echoing the warm molten horizon */}
      <motion.div
        ref={ctaCardRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl liquid-glass px-6 py-11 sm:px-8 sm:py-14 md:px-14 md:py-20"
      >
        {/* Scroll-Reactive Top Specular Edge Highlight */}
        <ScrollGlassGlint containerRef={ctaCardRef} />

        {/* Subtle Warm Horizon Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[620px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #FF551A 0%, rgba(255, 85, 26, 0) 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="surface-grain pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-overlay"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#FF551A] mb-2.5 sm:mb-3">Open to work</p>
            <h2 className="font-display text-[clamp(1.85rem,6vw,3.2rem)] md:text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white [text-wrap:balance]">
              Let&apos;s build something reliable together.
            </h2>
            <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-zinc-400 max-w-md">
              Available for IT Support roles and web or mobile collaborations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
            <MagneticButton className="w-full sm:w-auto" strength={5}>
              <button
                type="button"
                onClick={() => onOpenContact()}
                className="group inline-flex h-12 w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-white pl-6 pr-2 text-sm font-semibold text-[#09090B] shadow-[0_8px_28px_rgba(255,255,255,0.16)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF551A]"
              >
                <span>Get in touch</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF551A] text-[#09090B] transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </MagneticButton>

            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex h-12 items-center justify-center gap-2.5 rounded-full liquid-glass-subtle px-5 text-xs sm:text-sm font-medium text-zinc-100 hover:border-white/30 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
            >
              <Copy className="h-4 w-4 text-zinc-300 shrink-0" aria-hidden="true" />
              <span className="truncate">{PROFILE.email}</span>
            </button>
          </div>
        </div>

        {/* Real Social Links Row */}
        <div className="relative z-10 mt-9 sm:mt-10 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-5 sm:gap-x-6 gap-y-2 border-t border-white/[0.1] pt-5 text-xs text-zinc-400">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 hover:text-white transition-colors min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
            >
              <span className="font-medium text-zinc-200">{item.label}</span>
              <span className="hidden sm:inline text-zinc-400">· {item.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </motion.div>

      {/* Quiet Editorial Footer Bar with Live East Java (WIB) Local Time */}
      <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.1] pt-6 sm:pt-7 text-xs text-zinc-400 text-center sm:text-left">
        <p className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1">
          <span>© 2026 {PROFILE.fullName}</span>
          <span aria-hidden="true" className="text-zinc-400">
            ·
          </span>
          <span>{PROFILE.location}</span>
          {localTime && (
            <>
              <span aria-hidden="true" className="text-zinc-400">
                ·
              </span>
              <span className="font-mono text-[11px] tabular-nums text-zinc-300">
                {localTime} WIB
              </span>
            </>
          )}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="hidden sm:inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 px-2.5 font-mono text-[11px] text-zinc-400 hover:text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] rounded-sm"
          >
            <Command className="h-3 w-3" aria-hidden="true" />
            <span>K Quick Jump</span>
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 hover:text-white transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] rounded-sm"
          >
            CV
          </button>
          <a href="#home" className="inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] rounded-sm">
            Top
          </a>
          <a href="#about" className="inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] rounded-sm">
            About
          </a>
          <a href="#work" className="inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] rounded-sm">
            Work
          </a>
          <a href="#experience" className="inline-flex min-h-11 min-w-11 items-center justify-center px-2.5 hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] rounded-sm">
            Experience
          </a>
        </div>
      </div>
    </footer>
  );
}
