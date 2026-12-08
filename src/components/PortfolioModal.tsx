import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Mail,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  ABOUT_BIO_PARAGRAPHS,
  CONTACT_EMAIL,
  SHIPPED_PROJECTS,
  type ProcessNote,
  type ShippedProject,
} from '../data/portfolioData';

export type ActivePortfolioModal =
  | { type: 'contact' }
  | { type: 'project'; project: ShippedProject }
  | { type: 'note'; note: ProcessNote }
  | { type: 'resume' }
  | null;

interface PortfolioModalProps {
  modal: ActivePortfolioModal;
  onClose: () => void;
  onSwitchToContact: () => void;
}

export function PortfolioModal({
  modal,
  onClose,
  onSwitchToContact,
}: PortfolioModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setError('');
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, onClose]);

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback handled by direct mailto link
    }
  };

  const handleDownloadResume = () => {
    const resumeText = [
      'VICTOR YAKUB (VICTOR Y.K)',
      'Frontend Developer & UI/UX Designer | Based in Nigeria',
      `Email: ${CONTACT_EMAIL}`,
      '',
      'PROFILE',
      ...ABOUT_BIO_PARAGRAPHS,
      '',
      'EDUCATION',
      'B.Sc. Software Engineering — Federal University of Agriculture, Abeokuta (FUNAAB)',
      '',
      'SELECTED LIVE PROJECTS',
      ...SHIPPED_PROJECTS.map(
        (p) => `- ${p.folderTitle} (${p.visualStyleTag}): ${p.liveUrl} — ${p.role}`,
      ),
      '',
      'CORE SKILLS',
      'Visual Craft: Figma, Brand-Fit Web Design (Editorial Dark, Heritage Light, Bold Color, Glassmorphism), Visual Hierarchy',
      'Frontend Engineering: React, TypeScript, Tailwind CSS, Modern CSS, Tactile Motion',
      'Unified Delivery: AI-Assisted Rapid Prototyping, Vercel & Cloudflare Pages Production Deployments',
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Victor_Yakub_YK_Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (brief.trim().length < 8) {
      setError('Please add a brief note about your project or message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const isWide = modal?.type === 'project' || modal?.type === 'resume';

  return (
    <AnimatePresence>
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1D1508]/78 backdrop-blur-[2px]"
          />

          {/* Archival Paper / Dark Blueprint Modal Surface */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`relative z-10 w-full ${
              isWide ? 'max-w-[700px]' : 'max-w-[500px]'
            } max-h-[90vh] overflow-y-auto rounded-2xl finflo-paper-surface p-6 sm:p-8 text-[#1D1508] dark:text-[#FAF7F0] shadow-[0_28px_60px_rgba(0,0,0,0.45)] border border-[#1D1508]/16 dark:border-[#FDF2CE]/16`}
          >
            <div
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-24 -rotate-[1.5deg]"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#1D1508]/20 dark:border-[#FDF2CE]/20 bg-[#FFFDF7] dark:bg-[#1B160F] text-[#1D1508] dark:text-[#FAF7F0] transition-colors hover:bg-[#1D1508] hover:text-[#FDF2CE] dark:hover:bg-[#FA6121] dark:hover:text-[#1D1508]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* CASE STUDY LIGHTBOX VIEW */}
            {modal.type === 'project' && (
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FA6121]">
                  {modal.project.folderCode} · {modal.project.visualStyleTag}
                </div>
                <h3 className="mt-1 font-display text-3xl sm:text-4xl uppercase text-[#1D1508] dark:text-[#FAF7F0] pr-10">
                  {modal.project.headingTop} {modal.project.headingBottom}
                </h3>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#6C604C] dark:text-[#A99F8D]">
                  <span>{modal.project.role}</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={modal.project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[#FA6121] hover:underline"
                  >
                    <span>{modal.project.domainDisplay}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="mt-5 overflow-hidden rounded-xl border-4 border-[#FFFDF7] dark:border-[#241E15] shadow-md">
                  <img
                    src={modal.project.image}
                    alt={modal.project.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto aspect-[16/9] object-cover object-top"
                  />
                </div>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#1D1508]/10 dark:border-[#FDF2CE]/12 bg-[#FFFDF7] dark:bg-[#19140E] p-4">
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#FA6121]">
                      The Challenge
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#3E3424] dark:text-[#D1C7B6]">
                      {modal.project.problem}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#1D1508]/10 dark:border-[#FDF2CE]/12 bg-[#FFFDF7] dark:bg-[#19140E] p-4">
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#2F6BFF]">
                      My Approach
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#3E3424] dark:text-[#D1C7B6]">
                      {modal.project.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-[#1D1508]/10 dark:border-[#FDF2CE]/12 bg-[#FFFDF7] dark:bg-[#19140E] p-4">
                  <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1D1508] dark:text-[#FAF7F0]">
                    Key Deliverables
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#3E3424] dark:text-[#D1C7B6]">
                    {modal.project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-[#FA6121] font-bold">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="font-mono text-[11px] font-medium text-[#6C604C] dark:text-[#A99F8D]">
                    {modal.project.stack.join(' · ')}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={modal.project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#FA6121] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FFFDF7] hover:bg-[#E55114] transition-colors"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={onSwitchToContact}
                      className="rounded-lg bg-[#1D1508] dark:bg-[#FAF7F0] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FDF2CE] dark:text-[#1D1508] hover:opacity-90 transition-opacity"
                    >
                      Send a Message
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* PROCESS NOTE READER VIEW */}
            {modal.type === 'note' && (
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FA6121]">
                  {modal.note.topic} · {modal.note.readTime}
                </div>
                <h3 className="mt-2 font-display text-3xl uppercase leading-[1.02] text-[#1D1508] dark:text-[#FAF7F0] pr-10">
                  {modal.note.title}
                </h3>

                <div className="mt-4 overflow-hidden rounded-xl border-4 border-[#FFFDF7] dark:border-[#241E15] shadow-sm">
                  <img
                    src={modal.note.thumbnail}
                    alt={modal.note.title}
                    referrerPolicy="no-referrer"
                    className="w-full aspect-[16/9] object-cover object-top"
                  />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#2C2314] dark:text-[#D8CEBC]">
                  {modal.note.summary}
                </p>

                <div className="mt-4 rounded-xl bg-[#F6E299] p-4 text-[#1D1508]">
                  <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#6C5214]">
                    Core Principles
                  </div>
                  <ul className="mt-2 space-y-2 text-xs font-medium text-[#2C2314]">
                    {modal.note.takeaways.map((tip) => (
                      <li key={tip} className="flex items-start gap-2">
                        <span className="text-[#FA6121] font-bold">→</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg bg-[#1D1508] dark:bg-[#FA6121] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FDF2CE] dark:text-[#1D1508] hover:opacity-90"
                  >
                    Done Reading
                  </button>
                </div>
              </div>
            )}

            {/* RÉSUMÉ OVERVIEW + DOWNLOAD VIEW */}
            {modal.type === 'resume' && (
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FA6121]">
                  Curriculum Vitae Snapshot · 2026
                </div>
                <h3 className="mt-1 font-display text-3xl sm:text-4xl uppercase text-[#1D1508] dark:text-[#FAF7F0] pr-10">
                  VICTOR YAKUB (VICTOR Y.K)
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#5E5442] dark:text-[#B8AE9C]">
                  Frontend Developer &amp; UI/UX Designer · Based in Nigeria ·{' '}
                  {CONTACT_EMAIL}
                </p>

                <div className="mt-5 space-y-4">
                  <div className="rounded-xl border border-[#1D1508]/10 dark:border-[#FDF2CE]/12 bg-[#FFFDF7] dark:bg-[#19140E] p-4">
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#2F6BFF]">
                      Education
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-[#1D1508] dark:text-[#FAF7F0]">
                      B.Sc. Software Engineering
                    </div>
                    <div className="text-xs text-[#5E5442] dark:text-[#B8AE9C]">
                      Federal University of Agriculture, Abeokuta (FUNAAB) ·
                      Current
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#1D1508]/10 dark:border-[#FDF2CE]/12 bg-[#FFFDF7] dark:bg-[#19140E] p-4">
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#FA6121]">
                      Live Production Deployments
                    </div>
                    <ul className="mt-2 space-y-2 text-xs text-[#3E3424] dark:text-[#D1C7B6]">
                      {SHIPPED_PROJECTS.map((p) => (
                        <li
                          key={p.id}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <span>
                            <strong className="text-[#1D1508] dark:text-[#FAF7F0]">
                              {p.folderTitle}
                            </strong>{' '}
                            — {p.visualStyleTag}
                          </span>
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#FA6121] hover:underline"
                          >
                            <span>{p.domainDisplay}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#1D1508]/10 dark:border-[#FDF2CE]/12 bg-[#FFFDF7] dark:bg-[#19140E] p-4">
                    <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1F8A5B]">
                      Unified Capabilities
                    </div>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#3E3424] dark:text-[#D1C7B6]">
                      <div>
                        <strong className="text-[#1D1508] dark:text-[#FAF7F0]">
                          Visual Craft:
                        </strong>{' '}
                        Figma, Editorial Dark, Heritage Light, Bold Color &amp;
                        Glass UI
                      </div>
                      <div>
                        <strong className="text-[#1D1508] dark:text-[#FAF7F0]">
                          Frontend:
                        </strong>{' '}
                        React, TypeScript, Tailwind CSS, Modern CSS &amp; Motion
                      </div>
                      <div className="sm:col-span-2">
                        <strong className="text-[#1D1508] dark:text-[#FAF7F0]">
                          End-to-End Delivery:
                        </strong>{' '}
                        AI-Assisted Rapid Prototyping, Vercel &amp; Cloudflare
                        Pages Deployments
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1D1508]/25 dark:border-[#FDF2CE]/25 bg-[#FFFDF7] dark:bg-[#19140E] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#1D1508] dark:text-[#FAF7F0] hover:border-[#FA6121]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#FA6121]" />
                    <span>Download Résumé</span>
                  </button>
                  <button
                    type="button"
                    onClick={onSwitchToContact}
                    className="rounded-lg bg-[#FA6121] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FFFDF7] hover:bg-[#E55114]"
                  >
                    Contact Victor
                  </button>
                </div>
              </div>
            )}

            {/* UNIFIED CONTACT MESSAGE MODAL (no separate discipline tabs) */}
            {modal.type === 'contact' &&
              (submitted ? (
                <div className="py-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FA6121]/15 text-[#FA6121]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-3xl uppercase text-[#1D1508] dark:text-[#FAF7F0]">
                    Message Ready
                  </h3>
                  <p className="mt-2 text-sm text-[#4E4433] dark:text-[#C5BAA7] leading-relaxed">
                    Thanks {name}! Click below to send your message directly to{' '}
                    <span className="font-semibold text-[#1D1508] dark:text-[#FAF7F0]">
                      {CONTACT_EMAIL}
                    </span>{' '}
                    from your mail app.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `Portfolio Message from ${name}`,
                      )}&body=${encodeURIComponent(
                        `Hi Victor,\n\n${brief}\n\nBest,\n${name} (${email})`,
                      )}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#FA6121] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FFFDF7] hover:bg-[#E55114]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open in Mail App</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-lg bg-[#1D1508] dark:bg-[#FAF7F0] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FDF2CE] dark:text-[#1D1508]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FA6121]">
                    Direct Message · Victor Y.K
                  </div>
                  <h3 className="mt-1 font-display text-3xl uppercase text-[#1D1508] dark:text-[#FAF7F0] pr-10">
                    Let&apos;s Work Together
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4E4433] dark:text-[#C5BAA7]">
                    Design, frontend engineering, and rapid prototyping—all as
                    one end-to-end collaboration. Send a note or email me
                    directly.
                  </p>

                  {/* Quick Copy Email / Mailto Strip */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-[#1D1508]/12 dark:border-[#FDF2CE]/14 bg-[#FFFDF7] dark:bg-[#19140E] p-2.5">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1D1508] dark:text-[#FAF7F0] hover:text-[#FA6121] truncate"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#FA6121] shrink-0" />
                      <span>{CONTACT_EMAIL}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="ml-auto inline-flex items-center gap-1 rounded-md bg-[#1D1508]/8 dark:bg-[#FDF2CE]/10 px-2.5 py-1 font-mono text-[10.5px] font-bold text-[#1D1508] dark:text-[#FAF7F0] hover:bg-[#FA6121] hover:text-white transition-colors"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-[#1D1508] dark:text-[#FAF7F0]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Alex Rivera"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#1D1508]/20 dark:border-[#FDF2CE]/18 bg-[#FFFDF7] dark:bg-[#19140E] px-3.5 py-2.5 text-sm text-[#1D1508] dark:text-[#FAF7F0] placeholder:text-[#8E8473] focus:border-[#FA6121] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-[#1D1508] dark:text-[#FAF7F0]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="alex@studio.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#1D1508]/20 dark:border-[#FDF2CE]/18 bg-[#FFFDF7] dark:bg-[#19140E] px-3.5 py-2.5 text-sm text-[#1D1508] dark:text-[#FAF7F0] placeholder:text-[#8E8473] focus:border-[#FA6121] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-brief"
                        className="block text-xs font-bold text-[#1D1508] dark:text-[#FAF7F0]"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-brief"
                        rows={3}
                        required
                        placeholder="Tell me about what you're building, a redesign, or an opportunity..."
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#1D1508]/20 dark:border-[#FDF2CE]/18 bg-[#FFFDF7] dark:bg-[#19140E] px-3.5 py-2.5 text-sm text-[#1D1508] dark:text-[#FAF7F0] placeholder:text-[#8E8473] focus:border-[#FA6121] focus:outline-none resize-none"
                      />
                    </div>
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="mt-3 text-xs font-semibold text-[#E84E10]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="mt-6 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-lg px-4 py-2.5 text-xs font-semibold text-[#4E4433] dark:text-[#B8AE9C] hover:text-[#1D1508] dark:hover:text-[#FAF7F0]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-[#FA6121] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FFFDF7] shadow-sm transition-colors hover:bg-[#E55114] whitespace-nowrap"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              ))}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
