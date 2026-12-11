import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Maximize2, X } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { FloatingMobileShowcase } from './FloatingMobileShowcase';
import { useModalA11y } from '../utils/useModalA11y';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onSelectStudy: (study: CaseStudy) => void;
  onDiscussProject: (scope: string) => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onSelectStudy,
  onDiscussProject,
}: CaseStudyModalProps) {
  const [focusTab, setFocusTab] = useState<'architecture' | 'ux'>('architecture');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [readProgress, setReadProgress] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const activeTrapRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxCloseButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxOpenerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    activeTrapRef.current = lightboxOpen ? lightboxRef.current : modalRef.current;
    if (lightboxOpen) {
      lightboxOpenerRef.current = document.activeElement as HTMLElement | null;
      const timer = window.setTimeout(() => lightboxCloseButtonRef.current?.focus(), 20);
      return () => window.clearTimeout(timer);
    }
    const prevLightboxOpener = lightboxOpenerRef.current;
    if (prevLightboxOpener && document.contains(prevLightboxOpener)) {
      lightboxOpenerRef.current = null;
      prevLightboxOpener.focus();
    }
  }, [lightboxOpen, study]);

  useModalA11y(Boolean(study), activeTrapRef, closeButtonRef);

  useEffect(() => {
    setFocusTab('architecture');
    setActiveImageIndex(0);
    setImageError(false);
    setLightboxOpen(false);
    setReadProgress(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [study?.id]);

  const currentIndex = study ? CASE_STUDIES.findIndex((item) => item.id === study.id) : -1;
  const prevStudy =
    currentIndex >= 0
      ? CASE_STUDIES[(currentIndex - 1 + CASE_STUDIES.length) % CASE_STUDIES.length]
      : null;
  const nextStudy =
    currentIndex >= 0 ? CASE_STUDIES[(currentIndex + 1) % CASE_STUDIES.length] : null;

  const gallerySlides = study
    ? study.floatingShowcase
      ? ['__showcase__', ...study.gallery]
      : study.gallery
    : [];

  useEffect(() => {
    if (!study) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (lightboxOpen) {
        if (event.key === 'Escape') {
          event.preventDefault();
          setLightboxOpen(false);
        } else if (event.key === 'ArrowLeft' && gallerySlides.length > 1) {
          event.preventDefault();
          setActiveImageIndex((prev) => (prev - 1 + gallerySlides.length) % gallerySlides.length);
          setImageError(false);
        } else if (event.key === 'ArrowRight' && gallerySlides.length > 1) {
          event.preventDefault();
          setActiveImageIndex((prev) => (prev + 1) % gallerySlides.length);
          setImageError(false);
        }
        return;
      }

      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && prevStudy) {
        onSelectStudy(prevStudy);
      } else if (event.key === 'ArrowRight' && nextStudy) {
        onSelectStudy(nextStudy);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, lightboxOpen, gallerySlides.length, onClose, onSelectStudy, prevStudy, nextStudy]);

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setReadProgress(0);
      return;
    }
    setReadProgress(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
  };

  const activeSlide = gallerySlides[activeImageIndex] ?? study?.image ?? '';
  const isShowcaseSlide = activeSlide === '__showcase__' && Boolean(study?.floatingShowcase);
  const isPortraitMobileSlide = !isShowcaseSlide && Boolean(study?.floatingShowcase);

  return (
    <AnimatePresence>
      {study && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 md:p-8"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Surface (native bottom sheet on mobile, floating Liquid Glass modal on tablet/desktop) */}
          <motion.div
            ref={modalRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92vh] sm:max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl liquid-glass-modal"
          >
            {/* Top Specular Glass Rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
            />
            {/* Top Sticky Modal Bar with Live Reading Progress */}
            <div className="relative flex items-center justify-between gap-4 border-b border-white/[0.1] px-5 sm:px-6 md:px-8 py-4 bg-white/[0.03] backdrop-blur-md">
              <p className="text-xs text-zinc-400 truncate">
                <span className="font-mono tabular-nums text-zinc-400">
                  0{currentIndex + 1} / 0{CASE_STUDIES.length}
                </span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>{study.category}</span>
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                <span>{study.client}</span>
                <span aria-hidden="true" className="mx-1.5">
                  ·
                </span>
                <span className="font-mono tabular-nums">{study.year}</span>
              </p>

              <div className="flex items-center gap-4 shrink-0">
                <span className="hidden md:inline font-mono text-[11px] text-zinc-400">
                  ← → browse · Esc close
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full liquid-glass-subtle text-zinc-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* GPU Scroll Reading Progress Hairline */}
              <div
                aria-hidden="true"
                style={{ transform: `scaleX(${readProgress})` }}
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[#FF551A] transition-transform duration-75"
              />
            </div>

            {/* Scrollable Body */}
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="overflow-y-auto px-5 sm:px-6 md:px-8 py-6 sm:py-7 md:py-9"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={study.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-9"
                >
                  {/* Title, Summary & Real External Links */}
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="max-w-2xl">
                      <h2
                        id="case-study-modal-title"
                        className="font-display text-2xl md:text-4xl font-bold tracking-tight text-white [text-wrap:balance]"
                      >
                        {study.title}
                      </h2>
                      <p className="mt-3 text-base text-zinc-300 leading-relaxed">
                        {study.summary}
                      </p>
                    </div>

                    {(study.links?.live || study.links?.source) && (
                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        {study.links.live && (
                          <a
                            href={study.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-[#09090B] hover:bg-zinc-200 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                          >
                            <span>Live demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {study.links.source && (
                          <a
                            href={study.links.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-11 items-center gap-2 rounded-full liquid-glass-subtle px-4 text-xs font-semibold text-white hover:border-white/30 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                          >
                            <Github className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Source code</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Metadata Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-white/[0.08] pt-5 text-sm">
                    <div>
                      <p className="text-xs text-zinc-400">Role</p>
                      <p className="mt-1 font-medium text-white">{study.role}</p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">Technologies</p>
                      <p className="mt-1 font-medium text-white">{study.stack.join(' · ')}</p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <p className="text-xs text-zinc-400">Highlight</p>
                      <p className="mt-1 font-medium text-[#FF6B35]">{study.outcomeHeadline}</p>
                    </div>
                  </div>

                  {/* High-Resolution Screenshot Frame + Gallery Switcher */}
                  <div className="space-y-3">
                    <div className="overflow-hidden rounded-2xl border border-white/15 bg-black/50 aspect-[16/10]">
                      {imageError ? (
                        <div className="flex h-full w-full items-center justify-center p-8 text-center">
                          <div>
                            <p className="font-display text-xl font-semibold text-white">
                              {study.title}
                            </p>
                            <p className="mt-1 text-sm text-zinc-400">{study.sector}</p>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          aria-label={`Expand ${study.title} screenshot`}
                          className="group relative block h-full w-full cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF551A]"
                        >
                          {isShowcaseSlide && study.floatingShowcase ? (
                            <FloatingMobileShowcase
                              gradient={study.floatingShowcase.gradient}
                              splash={study.floatingShowcase.splash}
                              screens={study.floatingShowcase.screens}
                              className="transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                            />
                          ) : isPortraitMobileSlide && study.floatingShowcase ? (
                            <div
                              style={{ background: study.floatingShowcase.gradient }}
                              className="flex h-full w-full items-center justify-center p-4 sm:p-6"
                            >
                              {(() => {
                                const matchedScreen = study.floatingShowcase.screens.find(
                                  (s) => s.src === activeSlide
                                );
                                const capColor = matchedScreen?.topCapColor ?? '#FAF8F5';
                                const shouldCropTop = matchedScreen?.cropTop !== false;
                                return (
                                  <div
                                    style={{ backgroundColor: capColor }}
                                    className="flex flex-col h-full aspect-[9/19.2] overflow-hidden rounded-[22px] ring-1 ring-black/10 shadow-[0_20px_40px_-10px_rgba(45,14,4,0.38)] transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                                  >
                                    {shouldCropTop && (
                                      <div
                                        aria-hidden="true"
                                        style={{ backgroundColor: capColor }}
                                        className="h-[3.6%] w-full shrink-0"
                                      />
                                    )}
                                    <div className="relative flex-1 w-full overflow-hidden">
                                      <img
                                        src={activeSlide}
                                        alt={matchedScreen?.alt ?? study.imageAlt}
                                        referrerPolicy="no-referrer"
                                        onError={() => setImageError(true)}
                                        className={
                                          shouldCropTop
                                            ? 'w-[103.4%] max-w-none -ml-[1.7%] h-[104.8%] -mt-[4.8%] object-cover object-bottom'
                                            : 'h-full w-full object-cover object-top'
                                        }
                                      />
                                    </div>
                                  </div>
                                );
                              })()}
                            </div>
                          ) : (
                            <img
                              src={activeSlide}
                              alt={study.imageAlt}
                              referrerPolicy="no-referrer"
                              onError={() => setImageError(true)}
                              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                            />
                          )}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3.5 bottom-3.5 z-40 inline-flex items-center gap-1.5 rounded-full liquid-glass-nav px-3 py-1.5 text-[11px] font-medium text-white/95 opacity-90 sm:opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
                          >
                            <Maximize2 className="h-3.5 w-3.5 text-[#FF6B35]" />
                            <span>Expand</span>
                          </span>
                        </button>
                      )}
                    </div>

                    {gallerySlides.length > 1 && (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-zinc-400">
                          View {activeImageIndex + 1} of {gallerySlides.length}
                        </span>
                        <div className="no-scrollbar inline-flex items-center gap-1 rounded-full liquid-glass-subtle p-1 overflow-x-auto max-w-full">
                          {gallerySlides.map((slideKey, idx) => (
                            <button
                              key={slideKey}
                              type="button"
                              onClick={() => {
                                setActiveImageIndex(idx);
                                setImageError(false);
                              }}
                              className={`inline-flex min-h-11 items-center rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] ${
                                activeImageIndex === idx
                                  ? 'liquid-glass-lens text-white'
                                  : 'text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              {slideKey === '__showcase__' ? 'Overview' : `0${idx + (study.floatingShowcase ? 0 : 1)}`}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Architecture vs User Experience Focus Toggle + Project Specs */}
                  <div className="rounded-2xl liquid-glass-subtle p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                      <div>
                        <h3 className="font-display text-base font-semibold text-white">
                          Engineering &amp; UX Notes
                        </h3>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          Switch perspectives to inspect system architecture or interface craft
                        </p>
                      </div>

                      <div
                        role="tablist"
                        aria-label="Inspect architecture or UX focus"
                        className="inline-flex items-center gap-1 rounded-full liquid-glass-subtle p-1 self-start sm:self-auto"
                      >
                        {(
                          [
                            { id: 'architecture', label: 'Architecture' },
                            { id: 'ux', label: 'Interface & UX' },
                          ] as const
                        ).map((tab) => {
                          const isSelected = focusTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() => setFocusTab(tab.id)}
                              className={`relative inline-flex min-h-11 items-center rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] ${
                                isSelected ? 'text-[#09090B]' : 'text-zinc-400 hover:text-zinc-200'
                              }`}
                            >
                              {isSelected && (
                                <motion.span
                                  layoutId="modal-focus-tab-pill"
                                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                                  className="absolute inset-0 rounded-full bg-[#FF551A] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]"
                                />
                              )}
                              <span className="relative z-10">{tab.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <motion.div
                      key={`note-${focusTab}`}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18 }}
                      className="mb-6 rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3.5 text-sm leading-relaxed text-zinc-200"
                    >
                      {focusTab === 'architecture' ? study.architectureNote : study.userFocusNote}
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {study.metrics.map((item) => (
                        <div
                          key={item.label}
                          className="border-t border-white/[0.08] pt-4 sm:border-t-0 sm:pt-0"
                        >
                          <p className="text-xs text-zinc-400">{item.label}</p>
                          <p className="mt-1.5 font-display text-lg font-bold tabular-nums text-white">
                            {item.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Overview & Implementation Highlights */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="md:col-span-5">
                      <h3 className="font-display text-lg font-semibold text-white">Context</h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-300">{study.overview}</p>
                    </div>

                    <div className="md:col-span-7">
                      <h3 className="font-display text-lg font-semibold text-white">
                        Key Contributions
                      </h3>
                      <ol className="mt-3 space-y-4">
                        {study.highlights.map((step, index) => (
                          <li key={step} className="flex gap-4">
                            <span className="font-mono text-xs tabular-nums text-[#FF6B35] pt-1 shrink-0">
                              0{index + 1}
                            </span>
                            <p className="text-sm leading-relaxed text-zinc-300">{step}</p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  {/* Bottom Navigation & CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-white/[0.08] pt-7">
                    <div className="flex items-center gap-5">
                      {prevStudy && (
                        <button
                          type="button"
                          onClick={() => onSelectStudy(prevStudy)}
                          className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                        >
                          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                          <span>{prevStudy.title}</span>
                        </button>
                      )}
                      {nextStudy && (
                        <button
                          type="button"
                          onClick={() => onSelectStudy(nextStudy)}
                          className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                        >
                          <span>{nextStudy.title}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onDiscussProject(study.projectInquiryScope);
                      }}
                      className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-[#FF551A] px-5 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#FF6730] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Discuss a similar project</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Full-Screen Liquid Glass Screenshot Lightbox */}
          <AnimatePresence>
            {lightboxOpen && !imageError && (
              <motion.div
                ref={lightboxRef}
                role="dialog"
                aria-modal="true"
                aria-label={`${study.title} full-screen screenshot viewer`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setLightboxOpen(false)}
                className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/90 backdrop-blur-xl p-4 sm:p-8"
              >
                {/* Top Floating Liquid Glass Bar */}
                <div
                  onClick={(event) => event.stopPropagation()}
                  className="pointer-events-auto absolute top-4 sm:top-6 inset-x-4 sm:inset-x-8 mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full liquid-glass-nav px-4 sm:px-5 py-2.5"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-display text-xs sm:text-sm font-semibold text-white truncate">
                      {study.title}
                    </span>
                    {gallerySlides.length > 1 && (
                      <span className="font-mono text-[11px] tabular-nums text-zinc-400 shrink-0">
                        0{activeImageIndex + 1} / 0{gallerySlides.length}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden md:inline font-mono text-[11px] text-zinc-400">
                      {gallerySlides.length > 1 ? '← → switch · Esc close' : 'Esc close'}
                    </span>
                    <button
                      ref={lightboxCloseButtonRef}
                      type="button"
                      onClick={() => setLightboxOpen(false)}
                      aria-label="Close full-screen screenshot"
                      className="flex h-11 w-11 items-center justify-center rounded-full liquid-glass-subtle text-zinc-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Zoomed Screenshot Stage */}
                <div
                  onClick={(event) => event.stopPropagation()}
                  className="relative flex items-center justify-center max-w-full"
                >
                  {gallerySlides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveImageIndex(
                          (prev) => (prev - 1 + gallerySlides.length) % gallerySlides.length
                        );
                        setImageError(false);
                      }}
                      aria-label="Previous screenshot"
                      className="hidden sm:flex absolute -left-14 md:-left-16 h-11 w-11 items-center justify-center rounded-full liquid-glass-nav text-white hover:border-white/35 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}

                  <AnimatePresence mode="wait">
                    {isShowcaseSlide && study.floatingShowcase ? (
                      <motion.div
                        key="__showcase__"
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.965 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.975 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="w-[90vw] sm:w-[80vw] max-w-[1040px] aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
                      >
                        <FloatingMobileShowcase
                          gradient={study.floatingShowcase.gradient}
                          splash={study.floatingShowcase.splash}
                          screens={study.floatingShowcase.screens}
                        />
                      </motion.div>
                    ) : isPortraitMobileSlide && study.floatingShowcase ? (
                      (() => {
                        const matchedScreen = study.floatingShowcase.screens.find(
                          (s) => s.src === activeSlide
                        );
                        const capColor = matchedScreen?.topCapColor ?? '#FAF8F5';
                        const shouldCropTop = matchedScreen?.cropTop !== false;
                        return (
                          <motion.div
                            key={activeSlide}
                            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.965 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.975 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            style={{ backgroundColor: capColor }}
                            className="flex flex-col h-[78vh] sm:h-[82vh] max-w-[90vw] aspect-[9/19.2] overflow-hidden rounded-[28px] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
                          >
                            {shouldCropTop && (
                              <div
                                aria-hidden="true"
                                style={{ backgroundColor: capColor }}
                                className="h-[3.6%] w-full shrink-0"
                              />
                            )}
                            <div className="relative flex-1 w-full overflow-hidden">
                              <img
                                src={activeSlide}
                                alt={matchedScreen?.alt ?? study.imageAlt}
                                referrerPolicy="no-referrer"
                                className={
                                  shouldCropTop
                                    ? 'w-[103.4%] max-w-none -ml-[1.7%] h-[104.8%] -mt-[4.8%] object-cover object-bottom'
                                    : 'h-full w-full object-cover object-top'
                                }
                              />
                            </div>
                          </motion.div>
                        );
                      })()
                    ) : (
                      <motion.img
                        key={activeSlide}
                        src={activeSlide}
                        alt={study.imageAlt}
                        referrerPolicy="no-referrer"
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.965 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.975 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="max-h-[78vh] sm:max-h-[82vh] max-w-[92vw] sm:max-w-[82vw] w-auto h-auto object-contain rounded-2xl border border-white/15 bg-black/60 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
                      />
                    )}
                  </AnimatePresence>

                  {gallerySlides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveImageIndex((prev) => (prev + 1) % gallerySlides.length);
                        setImageError(false);
                      }}
                      aria-label="Next screenshot"
                      className="hidden sm:flex absolute -right-14 md:-right-16 h-11 w-11 items-center justify-center rounded-full liquid-glass-nav text-white hover:border-white/35 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Compact Bottom Gallery Switcher when multiple screenshots exist */}
                {gallerySlides.length > 1 && (
                  <div
                    onClick={(event) => event.stopPropagation()}
                    className="pointer-events-auto absolute bottom-5 sm:bottom-7 inline-flex items-center gap-1 rounded-full liquid-glass-nav p-1.5"
                  >
                    {gallerySlides.map((slideKey, idx) => (
                      <button
                        key={slideKey}
                        type="button"
                        onClick={() => {
                          setActiveImageIndex(idx);
                          setImageError(false);
                        }}
                        className={`inline-flex min-h-11 items-center rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] ${
                          activeImageIndex === idx
                            ? 'liquid-glass-lens text-white'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {slideKey === '__showcase__' ? 'Overview' : `0${idx + (study.floatingShowcase ? 0 : 1)}`}
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </AnimatePresence>
  );
}
