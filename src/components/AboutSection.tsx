import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { PROFILE } from '../data/portfolioData';

interface AboutSectionProps {
  onOpenContact: (defaultScope?: string) => void;
  onOpenResume: () => void;
}

export function AboutSection({ onOpenContact, onOpenResume }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 py-16 sm:py-20 md:py-24"
    >
      {/* Minimal 2-Column Editorial Split (activates from tablet md+ upward) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-start">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5"
        >
          <p className="text-sm font-semibold text-[#FF551A] mb-3">Behind the Work</p>
          <h2 className="font-display text-[clamp(1.95rem,5.5vw,3.25rem)] md:text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white [text-wrap:balance]">
            Shaping Systems That Make Work Simpler
          </h2>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7 md:pl-4 lg:pl-8 md:pt-2"
        >
          <p className="font-display text-lg sm:text-xl md:text-[23px] lg:text-[25px] font-semibold leading-[1.4] tracking-[-0.015em] text-zinc-100 max-w-xl">
            I&apos;m {PROFILE.fullName}, a software engineer in {PROFILE.location}.
            I worked on PT INKA&apos;s e-procurement portal and built Saku, an offline
            budgeting app.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 max-w-xl">
            <p className="text-xs leading-relaxed text-zinc-400">
              Let&apos;s build something
              <br className="hidden sm:inline" />
              <span className="sm:hidden"> </span>reliable together
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl liquid-glass-subtle px-4.5 text-sm font-medium text-zinc-100 hover:border-white/30 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
              >
                <FileText className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                <span>View CV</span>
              </button>

              <MagneticButton className="w-full sm:w-auto" strength={5}>
                <button
                  type="button"
                  onClick={() => onOpenContact('Web Application')}
                  className="group inline-flex h-11 w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-[#FF551A] pl-5 pr-1.5 text-sm font-semibold text-[#09090B] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_10px_28px_-6px_rgba(255,85,26,0.55)] transition-all duration-150 hover:bg-[#FF6730] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <span>Get in touch</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#09090B] text-[#FF551A] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
