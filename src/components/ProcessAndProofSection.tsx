import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { ScrollGlassGlint } from './ScrollGlassGlint';

const TECH_MARQUEE_ITEMS = [
  'Laravel',
  'Symfony',
  'PHP',
  'Kotlin',
  'Android',
  'Flutter',
  'React Native',
  'TypeScript',
  'React',
  'Tailwind CSS',
  'Advantech IoT',
];

export function ProcessAndProofSection() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const experienceCardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleToggleRow = (idx: number) => {
    setExpandedIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="experience" className="border-t border-white/[0.08]">
      {/* Edge-Faded Liquid Glass Technologies Marquee */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-white/[0.1] bg-white/[0.03] backdrop-blur-md py-4 select-none"
      >
        <div className="marquee-mask mx-auto max-w-[1440px] overflow-hidden">
          <div className="animate-marquee flex items-center gap-8 sm:gap-10">
            {[...TECH_MARQUEE_ITEMS, ...TECH_MARQUEE_ITEMS, ...TECH_MARQUEE_ITEMS].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="flex items-center gap-8 sm:gap-10 text-xs font-medium tracking-wide text-zinc-300/80 whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="text-[#FF6B35]/75">·</span>
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Minimal Expandable Career List */}
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 py-16 sm:py-20 md:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10 sm:mb-12">
          <div>
            <p className="text-sm font-semibold text-[#FF551A] mb-2.5 sm:mb-3">Experience</p>
            <h2 className="font-display text-[clamp(1.85rem,5vw,2.85rem)] md:text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
              Where I&apos;ve Worked
            </h2>
          </div>
          <p className="text-xs text-zinc-400">Select any role to view highlights</p>
        </div>

        <div
          ref={experienceCardRef}
          className="relative overflow-hidden rounded-3xl liquid-glass divide-y divide-white/[0.08]"
        >
          {/* Scroll-Reactive Specular Top Edge Highlight */}
          <ScrollGlassGlint containerRef={experienceCardRef} />

          {EXPERIENCE_TIMELINE.map((exp, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <motion.article
                key={`${exp.company}-${exp.period}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`transition-colors duration-150 ${
                  isExpanded ? 'bg-white/[0.035]' : 'hover:bg-white/[0.025]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleToggleRow(idx)}
                  aria-expanded={isExpanded}
                  className="grid w-full grid-cols-1 md:grid-cols-12 items-center gap-1.5 sm:gap-2 md:gap-6 px-5 sm:px-7 md:px-9 py-5 sm:py-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF551A]"
                >
                  <p
                    className={`md:col-span-3 font-mono text-[11.5px] sm:text-xs tabular-nums ${
                      idx === 0 ? 'text-[#FF6B35] font-medium' : 'text-zinc-400'
                    }`}
                  >
                    {exp.period}
                  </p>

                  <div className="md:col-span-5">
                    <h3 className="font-display text-base sm:text-[17px] md:text-lg font-bold text-white">
                      {exp.role}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">{exp.company}</p>
                  </div>

                  <div className="md:col-span-4 flex items-center justify-between md:justify-end gap-4 mt-1 md:mt-0">
                    <p className="text-xs text-zinc-400/90">{exp.tags.join(' · ')}</p>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full liquid-glass-subtle text-zinc-300 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-white border-white/25' : ''
                      }`}
                    >
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 px-5 sm:px-7 md:px-9 pb-6 pt-1">
                        <p className="md:col-span-3 text-xs text-zinc-400">{exp.location}</p>
                        <ul className="md:col-span-9 space-y-2 text-sm leading-relaxed text-zinc-300 border-t border-white/[0.08] pt-4 md:border-t-0 md:pt-0">
                          {exp.points.map((point) => (
                            <li key={point} className="flex gap-3">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF6B35]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
