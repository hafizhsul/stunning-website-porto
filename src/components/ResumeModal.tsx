import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, ExternalLink, Printer, X } from 'lucide-react';
import {
  CASE_STUDIES,
  EXPERIENCE_TIMELINE,
  PROFILE,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { useModalA11y } from '../utils/useModalA11y';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify?: (message: string) => void;
}

export function ResumeModal({ isOpen, onClose, onNotify }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useModalA11y(isOpen, modalRef, closeButtonRef);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadText = () => {
    const lines = [
      `${PROFILE.fullName.toUpperCase()}`,
      `${PROFILE.roleTitle} | ${PROFILE.location}`,
      `Email: ${PROFILE.email} | GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
      '',
      'EDUCATION',
      `${PROFILE.education.degree}`,
      `${PROFILE.education.institution} (${PROFILE.education.details})`,
      '',
      'WORK EXPERIENCE',
      ...EXPERIENCE_TIMELINE.flatMap((exp) => [
        `${exp.role} · ${exp.company} (${exp.period}) | ${exp.location}`,
        ...exp.points.map((point) => `  • ${point}`),
        '',
      ]),
      'FEATURED PROJECTS',
      ...CASE_STUDIES.map(
        (study) =>
          `  • ${study.title} (${study.year}) [${study.stack.join(', ')}]: ${study.summary}`
      ),
      '',
      'CORE CAPABILITIES',
      ...SKILL_GROUPS.map((group) => `  • ${group.title}: ${group.capabilities.join('; ')}`),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Hafizh_Sulthan_Bachtiyar_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify?.('Downloaded CV summary');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 md:p-8 print:static print:block print:p-0"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md print:hidden"
          />

          {/* Liquid Glass CV Sheet */}
          <motion.div
            ref={modalRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[92vh] sm:max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl liquid-glass-modal print:max-h-none print:rounded-none print:border-0 print:bg-white print:text-black print:shadow-none"
          >
            {/* Top Specular Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent print:hidden"
            />

            {/* Sticky Action Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.1] bg-white/[0.03] px-5 sm:px-7 py-4 print:hidden">
              <div>
                <h2 id="resume-modal-title" className="font-display text-base font-bold text-white">
                  Curriculum Vitae
                </h2>
                <p className="text-xs text-zinc-400">{PROFILE.fullName}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full bg-white px-4 text-xs font-semibold text-[#09090B] hover:bg-zinc-200 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadText}
                  className="hidden sm:inline-flex h-11 items-center gap-1.5 rounded-full liquid-glass-subtle px-4 text-xs font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download .txt</span>
                </button>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV preview"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full liquid-glass-subtle text-zinc-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Structured CV Content */}
            <div className="overflow-y-auto px-5 sm:px-8 py-6 sm:py-8 space-y-8 print:overflow-visible print:p-8">
              {/* Header Identity */}
              <div className="border-b border-white/[0.1] pb-6 print:border-zinc-300">
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white print:text-black">
                  {PROFILE.fullName}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#FF7340] print:text-zinc-700">
                  {PROFILE.roleTitle} · IT Support &amp; Full-Stack / Mobile Development
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 print:text-zinc-600">
                  <span>{PROFILE.location}</span>
                  <span>·</span>
                  <a href={`mailto:${PROFILE.email}`} className="inline-flex min-h-11 items-center rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]">
                    {PROFILE.email}
                  </a>
                  <span>·</span>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                  >
                    <span>github.com/hafizhsul</span>
                    <ExternalLink className="h-3 w-3 print:hidden" aria-hidden="true" />
                  </a>
                  <span>·</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 rounded-sm hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                  >
                    <span>linkedin.com/in/hafizhsulthan</span>
                    <ExternalLink className="h-3 w-3 print:hidden" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Education */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-3 print:text-zinc-500">
                  Education
                </h4>
                <div className="rounded-2xl liquid-glass-subtle p-4 sm:p-5 print:border print:border-zinc-200 print:bg-transparent">
                  <p className="font-display text-sm sm:text-base font-bold text-white print:text-black">
                    {PROFILE.education.institution}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-zinc-300 print:text-zinc-700">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#FF7340] print:text-zinc-600">
                    {PROFILE.education.details}
                  </p>
                </div>
              </div>

              {/* Experience */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-3 print:text-zinc-500">
                  Experience
                </h4>
                <div className="space-y-5">
                  {EXPERIENCE_TIMELINE.map((exp) => (
                    <div
                      key={`${exp.company}-${exp.period}`}
                      className="border-b border-white/[0.08] pb-5 last:border-b-0 last:pb-0 print:border-zinc-200"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <div>
                          <p className="font-display text-sm sm:text-base font-bold text-white print:text-black">
                            {exp.role}
                          </p>
                          <p className="text-xs sm:text-sm text-zinc-300 print:text-zinc-700">
                            {exp.company} · {exp.location}
                          </p>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-zinc-400 print:text-zinc-600">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm leading-relaxed text-zinc-300 print:text-zinc-700">
                        {exp.points.map((point) => (
                          <li key={point} className="flex gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#FF6B35] print:bg-black"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills Summary */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-3 print:text-zinc-500">
                  Core Skills
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.index}
                      className="rounded-2xl liquid-glass-subtle p-4 print:border print:border-zinc-200 print:bg-transparent"
                    >
                      <p className="font-display text-xs font-bold text-white print:text-black">
                        {group.title}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400 print:text-zinc-700">
                        {group.capabilities.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
