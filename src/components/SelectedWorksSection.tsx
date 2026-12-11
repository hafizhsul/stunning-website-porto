import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  CASE_STUDIES,
  PROFILE,
  type CaseStudy,
  type ProjectCategory,
} from '../data/portfolioData';
import { FloatingMobileShowcase } from './FloatingMobileShowcase';

interface SelectedWorksSectionProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onOpenCaseStudy: (study: CaseStudy) => void;
}

const CATEGORIES: ProjectCategory[] = ['All Work', 'Mobile', 'Frontend', 'Full-stack'];

function ProjectImage({ study }: { study: CaseStudy }) {
  const [hasError, setHasError] = useState(false);

  if (study.floatingShowcase) {
    return (
      <FloatingMobileShowcase
        gradient={study.floatingShowcase.gradient}
        splash={study.floatingShowcase.splash}
        screens={study.floatingShowcase.screens}
        className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
      />
    );
  }

  if (hasError) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#121216] p-8">
        <p className="font-display text-xl font-bold text-white">{study.title}</p>
      </div>
    );
  }

  return (
    <img
      src={study.image}
      alt={study.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
    />
  );
}

function GlassProjectCard({
  study,
  index,
  prefersReducedMotion,
  onOpenCaseStudy,
}: {
  study: CaseStudy;
  index: number;
  prefersReducedMotion: boolean | null;
  onOpenCaseStudy: (study: CaseStudy) => void;
}) {
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.55 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.55 });

  const spotlightX = useMotionValue(50);
  const spotlightY = useMotionValue(50);
  const spotlightOpacity = useMotionValue(0);
  const smoothSpotlightOpacity = useSpring(spotlightOpacity, { stiffness: 280, damping: 28 });

  const sheenBackground = useMotionTemplate`radial-gradient(380px circle at ${spotlightX}% ${spotlightY}%, rgba(255, 255, 255, 0.13), rgba(255, 85, 26, 0.055) 36%, transparent 66%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    spotlightX.set(px * 100);
    spotlightY.set(py * 100);
    spotlightOpacity.set(1);

    // Subtle desktop 3D Liquid Glass tilt (±2.75deg max)
    rawRotateY.set((px - 0.5) * 5.5);
    rawRotateX.set(-(py - 0.5) * 5.5);
  };

  const handlePointerReset = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    spotlightOpacity.set(0);
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.28,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.04, 0.16),
        ease: [0.16, 1, 0.3, 1],
      }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transformPerspective: 1100,
              rotateX,
              rotateY,
            }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerReset}
      onPointerCancel={handlePointerReset}
      className="group relative overflow-hidden rounded-3xl liquid-glass hover:border-white/[0.26] transition-[border-color,box-shadow] duration-200 will-change-transform"
    >
      {/* Top Specular Glass Rim Catch-Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />

      {/* Pointer-Tracked Optical Sheen (desktop only) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            opacity: smoothSpotlightOpacity,
            background: sheenBackground,
          }}
        />
      )}

      <button
        type="button"
        onClick={() => onOpenCaseStudy(study)}
        className="relative z-10 flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF551A] rounded-3xl"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090D]">
          <ProjectImage study={study} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B10]/65 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-25"
          />
        </div>

        <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
          <div className="min-w-0">
            <h3 className="font-display text-lg md:text-xl font-bold tracking-tight text-white truncate">
              {study.title}
            </h3>
            <p className="mt-1 text-xs text-zinc-400 truncate">
              {study.category} · {study.stack.slice(0, 2).join(' / ')} ·{' '}
              <span className="font-mono tabular-nums">{study.year}</span>
            </p>
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full liquid-glass-subtle text-zinc-200 transition-all duration-200 group-hover:border-[#FF551A] group-hover:bg-[#FF551A] group-hover:text-white">
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
              aria-hidden="true"
            />
          </span>
        </div>
      </button>
    </motion.article>
  );
}

export function SelectedWorksSection({
  activeCategory,
  onSelectCategory,
  onOpenCaseStudy,
}: SelectedWorksSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const filteredStudies =
    activeCategory === 'All Work'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === activeCategory);

  return (
    <section
      id="work"
      className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 py-14 sm:py-16 md:py-24 border-t border-white/[0.08]"
    >
      {/* Simple Header & Liquid Glass Filter Capsule */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
        <div>
          <p className="text-sm font-semibold text-[#FF551A] mb-2.5 sm:mb-3">Selected Work</p>
          <h2 className="font-display text-[clamp(1.85rem,5vw,2.85rem)] md:text-[clamp(1.9rem,3.4vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
            Featured Projects
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="no-scrollbar inline-flex items-center gap-1 rounded-xl liquid-glass-subtle p-1 self-start md:self-auto overflow-x-auto max-w-full"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`relative inline-flex min-h-11 items-center rounded-lg px-3.5 sm:px-4 py-2 text-xs md:text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-lg liquid-glass-lens"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Uniform Two-Column Card Grid across all categories */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        >
          {filteredStudies.length === 0 ? (
            <div className="md:col-span-2 rounded-3xl liquid-glass p-8 sm:p-10 text-center">
              <p className="font-display text-lg font-semibold text-white">
                No projects in {activeCategory} yet.
              </p>
              <p className="mt-2 text-sm text-zinc-400">
                Try another category or reset to view all shipped projects.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('All Work')}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#FF551A] px-5 text-sm font-semibold text-[#09090B] hover:bg-[#FF6730] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Show all projects
              </button>
            </div>
          ) : (
            filteredStudies.map((study, idx) => (
              <GlassProjectCard
                key={study.id}
                study={study}
                index={idx}
                prefersReducedMotion={prefersReducedMotion}
                onOpenCaseStudy={onOpenCaseStudy}
              />
            ))
          )}
        </motion.div>
      </AnimatePresence>

      {/* Quiet GitHub Link */}
      <div className="mt-8 sm:mt-10 flex justify-center sm:justify-end">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-xl liquid-glass-subtle px-5 text-xs font-medium text-zinc-200 hover:border-white/28 hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
        >
          <span>More on GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#FF7340]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
