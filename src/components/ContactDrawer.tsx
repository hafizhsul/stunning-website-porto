import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Copy, ExternalLink, Mail, MessageCircle, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { copyToClipboard } from '../utils/clipboard';
import { useModalA11y } from '../utils/useModalA11y';

interface ContactDrawerProps {
  isOpen: boolean;
  initialScope?: string;
  onClose: () => void;
  onNotify?: (message: string) => void;
}

const SCOPES = [
  'Web Application',
  'Mobile App Development',
  'IT Support / Helpdesk',
  'IoT & Dashboard',
];
const TIMELINES = ['Immediately', 'This month', 'Flexible'];

interface EastJavaTimeStatus {
  timeLabel: string;
  responseNote: string;
}

function getEastJavaTimeStatus(): EastJavaTimeStatus {
  const now = new Date();
  const timeLabel = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);

  const hourPart = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    hour12: false,
  }).format(now);
  const hour = Number.parseInt(hourPart, 10);
  const isWorkHours = !Number.isNaN(hour) && hour >= 8 && hour < 21;

  return {
    timeLabel: `${timeLabel} WIB`,
    responseNote: isWorkHours
      ? 'Usually replies within a few hours'
      : 'Outside 08:00-21:00 WIB · Usually replies next morning',
  };
}

export function ContactDrawer({
  isOpen,
  initialScope,
  onClose,
  onNotify,
}: ContactDrawerProps) {
  const [selectedScope, setSelectedScope] = useState(initialScope || SCOPES[0]);
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [wibStatus, setWibStatus] = useState<EastJavaTimeStatus>(() => getEastJavaTimeStatus());

  const prefersReducedMotion = useReducedMotion();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useModalA11y(isOpen, drawerRef, closeButtonRef);

  useEffect(() => {
    if (!isOpen) return;
    setWibStatus(getEastJavaTimeStatus());
    const timer = window.setInterval(() => {
      setWibStatus(getEastJavaTimeStatus());
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [isOpen]);

  useEffect(() => {
    if (initialScope && SCOPES.includes(initialScope)) {
      setSelectedScope(initialScope);
    }
  }, [initialScope]);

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

  const formattedMessage = useMemo(() => {
    const cleanName = name.trim() || 'A visitor';
    const cleanEmail = email.trim();
    const cleanBrief = message.trim();
    return [
      `Hi Hafizh, I'm ${cleanName}.`,
      `Topic: ${selectedScope}`,
      `Timeline: ${selectedTimeline}`,
      cleanEmail ? `Email: ${cleanEmail}` : '',
      '',
      cleanBrief,
    ]
      .filter((line, idx, arr) => line !== '' || (idx > 0 && arr[idx - 1] !== ''))
      .join('\n');
  }, [name, email, message, selectedScope, selectedTimeline]);

  const whatsappHref = useMemo(() => {
    return `${PROFILE.whatsappUrl}?text=${encodeURIComponent(formattedMessage)}`;
  }, [formattedMessage]);

  const mailtoHref = useMemo(() => {
    const subject = `[Portfolio Inquiry] ${selectedScope} - ${name.trim() || 'New Contact'}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      formattedMessage
    )}`;
  }, [formattedMessage, selectedScope, name]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes('@') || !trimmedMessage) {
      setError('Please enter your name, a valid email address, and a short message.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleCopyDraft = async () => {
    const copied = await copyToClipboard(formattedMessage);
    onNotify?.(
      copied
        ? 'Copied inquiry message'
        : 'Could not copy automatically. Please copy from the preview.'
    );
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setError('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-drawer-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.div
            ref={drawerRef}
            initial={prefersReducedMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? undefined : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col liquid-glass-modal border-y-0 border-r-0"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.1] bg-white/[0.03] px-5 sm:px-8 py-4 sm:py-5">
              <div className="min-w-0">
                <h2
                  id="contact-drawer-title"
                  className="font-display text-lg font-bold text-white"
                >
                  Get in Touch with Hafizh
                </h2>
                <p className="mt-1 text-xs text-zinc-300">
                  East Java, Indonesia ·{' '}
                  <span className="font-mono tabular-nums text-white">{wibStatus.timeLabel}</span>
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {wibStatus.responseNote}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close contact drawer"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full liquid-glass-subtle text-zinc-200 hover:border-white/30 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-6 sm:py-7">
              {submitted ? (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="flex h-full flex-col justify-center py-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF551A]/18 text-[#FF6B35] border border-[#FF551A]/35">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Ready to send, {name.trim().split(' ')[0]}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    Your inquiry for{' '}
                    <span className="text-white font-medium">{selectedScope}</span> is pre-filled
                    below. Choose WhatsApp for the fastest reply or send directly via email.
                  </p>

                  {/* Pre-filled Handoff Actions */}
                  <div className="mt-6 space-y-2.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-12 w-full items-center justify-between rounded-full bg-[#FF551A] pl-5 pr-2 text-sm font-semibold text-[#09090B] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] hover:bg-[#FF6730] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send pre-filled via WhatsApp</span>
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#09090B] text-[#FF551A] transition-transform duration-200 group-hover:translate-x-0.5">
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>

                    <a
                      href={mailtoHref}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl liquid-glass-subtle px-5 text-sm font-semibold text-white hover:border-white/30 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                    >
                      <Mail className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                      <span>Open pre-filled in Email app</span>
                    </a>
                  </div>

                  {/* Summary Preview */}
                  <div className="mt-6 rounded-2xl liquid-glass-subtle p-4 text-xs space-y-2.5 text-zinc-300">
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Topic</span>
                      <span className="font-medium text-white">{selectedScope}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Timeline</span>
                      <span className="font-medium text-white">{selectedTimeline}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-zinc-400">Reply email</span>
                      <span className="font-medium text-white truncate">{email.trim()}</span>
                    </div>
                    <div className="border-t border-white/[0.08] pt-2.5 flex items-center justify-between gap-3">
                      <span className="text-zinc-400 truncate">{message.trim()}</span>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex min-h-11 items-center gap-1 px-2 text-zinc-300 hover:text-white shrink-0 cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                      >
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-11 items-center px-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                    >
                      Edit message
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="inline-flex min-h-11 items-center px-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A]"
                    >
                      Back to portfolio
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {/* Scope Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-2.5">
                      How can I help your team?
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {SCOPES.map((scope) => {
                        const active = selectedScope === scope;
                        return (
                          <button
                            key={scope}
                            type="button"
                            onClick={() => setSelectedScope(scope)}
                            className={`h-11 rounded-xl border px-3 text-xs font-medium text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] ${
                              active
                                ? 'border-[#FF551A]/75 bg-[#FF551A]/18 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)]'
                                : 'liquid-glass-subtle text-zinc-300 hover:border-white/25'
                            }`}
                          >
                            {scope}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Timeline Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-2.5">
                      Availability window
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {TIMELINES.map((item) => {
                        const active = selectedTimeline === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setSelectedTimeline(item)}
                            className={`h-11 rounded-xl px-2 text-xs font-medium text-center transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] ${
                              active
                                ? 'liquid-glass-lens text-white'
                                : 'liquid-glass-subtle text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Details */}
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-semibold text-zinc-300 mb-2"
                      >
                        Your name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="Your full name"
                        className="w-full h-11 rounded-xl bg-white/[0.045] backdrop-blur-md border border-white/15 px-4 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF551A] focus:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FF551A] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold text-zinc-300 mb-2"
                      >
                        Email address
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="you@company.com"
                        className="w-full h-11 rounded-xl bg-white/[0.045] backdrop-blur-md border border-white/15 px-4 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF551A] focus:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FF551A] transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-brief"
                        className="block text-xs font-semibold text-zinc-300 mb-2"
                      >
                        Project or role details
                      </label>
                      <textarea
                        id="inquiry-brief"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="Tell me what you need, from hardware/network troubleshooting and IT support to building a web or mobile app..."
                        className="w-full rounded-xl bg-white/[0.045] backdrop-blur-md border border-white/15 px-4 py-3 text-sm text-white placeholder:text-zinc-400 focus:border-[#FF551A] focus:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#FF551A] transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#FF7340]">
                      {error}
                    </p>
                  )}

                  <div className="space-y-3 pt-1">
                    <button
                      type="submit"
                      className="group flex h-12 w-full items-center justify-between rounded-full bg-[#FF551A] pl-6 pr-2 text-sm font-semibold text-[#09090B] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)] hover:bg-[#FF6730] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Prepare WhatsApp / Email handoff</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#09090B] text-[#FF551A] transition-transform duration-200 group-hover:translate-x-0.5">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>

                    <p className="text-center text-xs text-zinc-400">
                      Or reach out directly via{' '}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex min-h-11 items-center px-1 text-zinc-300 hover:text-white underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] rounded-sm"
                      >
                        {PROFILE.email}
                      </a>{' '}
                      ·{' '}
                      <a
                        href={PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center px-1 text-zinc-300 hover:text-white underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF551A] rounded-sm"
                      >
                        WhatsApp
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
