import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Copy, CornerDownLeft, FileText, Mail, Search, X } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/portfolioData';
import { useModalA11y } from '../utils/useModalA11y';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenCaseStudy: (study: CaseStudy) => void;
  onOpenContact: (scope?: string) => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: 'Case Studies' | 'Sections' | 'Actions';
  label: string;
  meta: string;
  icon: 'arrow' | 'mail' | 'copy' | 'file';
  onSelect: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onNavigateSection,
  onOpenCaseStudy,
  onOpenContact,
  onOpenResume,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const paletteRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useModalA11y(isOpen, paletteRef, inputRef);

  const items: CommandItem[] = useMemo(
    () => [
      ...CASE_STUDIES.map((study) => ({
        id: `study-${study.id}`,
        group: 'Case Studies' as const,
        label: study.title,
        meta: `${study.client} · ${study.sector} · ${study.year}`,
        icon: 'arrow' as const,
        onSelect: () => {
          onClose();
          onOpenCaseStudy(study);
        },
      })),
      {
        id: 'sec-home',
        group: 'Sections',
        label: 'Hero Overview',
        meta: 'Top of portfolio',
        icon: 'arrow',
        onSelect: () => {
          onClose();
          onNavigateSection('home');
        },
      },
      {
        id: 'sec-about',
        group: 'Sections',
        label: 'About Hafizh',
        meta: 'Background, Politeknik Negeri Madiun & facts',
        icon: 'arrow',
        onSelect: () => {
          onClose();
          onNavigateSection('about');
        },
      },
      {
        id: 'sec-work',
        group: 'Sections',
        label: 'Selected Work',
        meta: 'ReaVideo Skills, Netxora, PA Logistik, Saku, Router Watch, Kinetik, Solis Smoothies, IntervalFit, StuntZilla, INKA',
        icon: 'arrow',
        onSelect: () => {
          onClose();
          onNavigateSection('work');
        },
      },
      {
        id: 'sec-experience',
        group: 'Sections',
        label: 'Experience',
        meta: 'Work history at PT INKA, Bangkit, Eforel, Kominfo, CV Pramita',
        icon: 'arrow',
        onSelect: () => {
          onClose();
          onNavigateSection('experience');
        },
      },
      {
        id: 'act-contact',
        group: 'Actions',
        label: 'Get in Touch',
        meta: 'Open contact drawer',
        icon: 'mail',
        onSelect: () => {
          onClose();
          onOpenContact();
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'View / Download CV',
        meta: 'Resume preview & PDF print',
        icon: 'file',
        onSelect: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: 'Copy Email Address',
        meta: 'hafizhbachtiyar123@gmail.com',
        icon: 'copy',
        onSelect: () => {
          onCopyEmail();
          onClose();
        },
      },
    ],
    [onClose, onCopyEmail, onNavigateSection, onOpenCaseStudy, onOpenContact, onOpenResume]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, filtered, activeIndex]);

  const groups: Array<'Case Studies' | 'Sections' | 'Actions'> = [
    'Case Studies',
    'Sections',
    'Actions',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[15vh]"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            ref={paletteRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl liquid-glass-modal"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/[0.1] px-5 py-3 focus-within:border-[#FF551A]/70">
              <Search className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                aria-label="Search case studies, sections, or actions"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a case study, section, or action..."
                className="w-full min-h-11 rounded-lg bg-transparent px-1 text-sm text-white placeholder:text-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#FF551A]"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-white/[0.06] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-10 text-center text-sm text-zinc-400">
                  No matching projects or sections found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filtered.filter((item) => item.group === groupName);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 text-[11px] font-medium text-zinc-400">
                        {groupName}
                      </p>
                      <div className="space-y-0.5">
                        {groupItems.map((item) => {
                          const flatIdx = filtered.findIndex((entry) => entry.id === item.id);
                          const isHighlighted = flatIdx === activeIndex;

                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setActiveIndex(flatIdx)}
                              onClick={item.onSelect}
                              className={`flex min-h-11 w-full items-center justify-between gap-4 rounded-2xl px-3.5 py-2.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FF551A] ${
                                isHighlighted
                                  ? 'liquid-glass-lens text-white'
                                  : 'text-zinc-300 hover:bg-white/[0.05]'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-medium truncate">{item.label}</p>
                                <p className="text-xs text-zinc-400 truncate mt-0.5">{item.meta}</p>
                              </div>
                              <span
                                className={`shrink-0 transition-colors ${
                                  isHighlighted ? 'text-[#FF6B35]' : 'text-zinc-400'
                                }`}
                              >
                                {item.icon === 'mail' ? (
                                  <Mail className="h-4 w-4" aria-hidden="true" />
                                ) : item.icon === 'copy' ? (
                                  <Copy className="h-4 w-4" aria-hidden="true" />
                                ) : item.icon === 'file' ? (
                                  <FileText className="h-4 w-4" aria-hidden="true" />
                                ) : (
                                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Quiet Keyboard Legend */}
            <div className="flex items-center justify-between border-t border-white/[0.1] bg-white/[0.03] px-5 py-2.5 text-[11px] text-zinc-400">
              <span className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="h-3 w-3" aria-hidden="true" /> Open
                </span>
              </span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
