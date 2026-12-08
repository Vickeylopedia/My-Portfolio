import {
  ArrowDown,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Moon,
  Sun,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  CONTACT_EMAIL,
  SHIPPED_PROJECTS,
  type ShippedProject,
} from '../data/portfolioData';

interface HeroSectionProps {
  onOpenContact: () => void;
  onOpenProject: (project: ShippedProject) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Works', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#craft' },
  { label: 'Notes', href: '#collaborate' },
  { label: 'Contact', href: '#contact-footer' },
];

export function HeroSection({
  onOpenContact,
  onOpenProject,
  isDark,
  onToggleTheme,
}: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const [hoveredId, setHoveredId] = useState<string>(SHIPPED_PROJECTS[0].id);

  const activePreview =
    SHIPPED_PROJECTS.find((p) => p.id === hoveredId) ?? SHIPPED_PROJECTS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onOpenContact();
    }
  };

  return (
    <section className="relative w-full">
      {/* Crisp Top Bar — strict 3-zone contract */}
      <header className="sticky top-0 z-40 w-full border-b border-[#1D1508]/12 dark:border-[#FDF2CE]/12 bg-[#FAF7F0]/92 dark:bg-[#110E0A]/90 backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-8 px-6 py-3.5 sm:px-10">
          <a
            href="#"
            className="font-display text-2xl sm:text-[26px] tracking-wide text-[#1D1508] dark:text-[#FAF7F0] whitespace-nowrap shrink-0 transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6BFF]"
          >
            VICTOR Y.K
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-[13px] font-semibold text-[#3E3424] dark:text-[#D1C7B6]"
          >
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.label}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1D1508] dark:hover:text-[#FFFDF7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6BFF] ${
                  idx === 0
                    ? 'text-[#1D1508] dark:text-[#FFFDF7] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-[#F5CE46]'
                    : 'hover:underline underline-offset-4 decoration-[#FA6121] decoration-2'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="rounded-md bg-[#1D1508] dark:bg-[#FA6121] px-5 py-2.5 font-mono text-xs font-bold tracking-wider text-[#FAF7F0] dark:text-[#1D1508] uppercase shadow-sm transition-all duration-150 hover:bg-[#FA6121] hover:text-[#FFFDF7] dark:hover:bg-[#FF763C] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF]"
            >
              LET&apos;S TALK
            </button>
          </div>
        </div>
      </header>

      {/* Compact Editorial Hero on Ruled Paper */}
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10 pt-6 sm:pt-9 pb-6 sm:pb-10">
        {/* Hero Utility Strip: Role Metadata + 1-Click Copy Email + Light/Dark Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1508]/10 dark:border-[#FDF2CE]/10 pb-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium text-[#6C604C] dark:text-[#A99F8D] tracking-wider uppercase">
            <span>Frontend Developer &amp; UI/UX Designer</span>
            <span aria-hidden="true">·</span>
            <span>FUNAAB</span>
            <span aria-hidden="true">·</span>
            <span>Nigeria</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#1D1508]/16 dark:border-[#FDF2CE]/18 bg-[#FFFDF7] dark:bg-[#1B160F] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#1D1508] dark:text-[#FAF7F0] transition-colors hover:border-[#FA6121] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1F8A5B]" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#FA6121]" />
                  <span>{CONTACT_EMAIL}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isDark
                  ? 'Switch to Light Paper theme'
                  : 'Switch to Dark Blueprint theme'
              }
              className="inline-flex items-center gap-1.5 rounded-md border border-[#1D1508]/16 dark:border-[#FDF2CE]/18 bg-[#FFFDF7] dark:bg-[#1B160F] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#1D1508] dark:text-[#FAF7F0] transition-colors hover:border-[#2F6BFF] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF]"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#F5CE46]" />
                  <span>Light Paper</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#2F6BFF]" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Centered Selection-Box Masthead + Unified Positioning + CTAs */}
        <div className="mt-7 sm:mt-9 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="relative inline-block border-[1.5px] border-[#2F6BFF] bg-[#FFFDF7]/85 dark:bg-[#1A150E]/90 px-6 sm:px-10 py-2 sm:py-3"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 border-[1.5px] border-[#2F6BFF] bg-white dark:bg-[#110E0A]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[5px] -top-[5px] h-2.5 w-2.5 border-[1.5px] border-[#2F6BFF] bg-white dark:bg-[#110E0A]"
            />
            <span
              aria-hidden="true"
              className="absolute -left-[5px] -bottom-[5px] h-2.5 w-2.5 border-[1.5px] border-[#2F6BFF] bg-white dark:bg-[#110E0A]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[5px] -bottom-[5px] h-2.5 w-2.5 border-[1.5px] border-[#2F6BFF] bg-white dark:bg-[#110E0A]"
            />

            <h1 className="font-display uppercase text-[#1D1508] dark:text-[#FAF7F0] text-[clamp(2.6rem,7vw,5.8rem)] leading-[0.91] tracking-[-0.005em] text-balance">
              VICTOR <span className="text-[#FA6121]">YAKUB</span>
            </h1>
          </motion.div>

          <p className="mt-4 max-w-[680px] text-[14.5px] sm:text-[15.5px] font-medium leading-[1.66] text-[#3E3424] dark:text-[#D1C7B6]">
            I&apos;m Victor Yakub (also known as{' '}
            <strong className="font-bold text-[#1D1508] dark:text-[#FFFDF7]">
              Victor Y.K
            </strong>
            ), a Frontend Developer and UI/UX Designer based in Nigeria. I bring
            visual craft, clean frontend engineering, and modern AI-assisted
            workflows together as one cohesive process—turning complex ideas
            into responsive, brand-tailored web and mobile experiences with
            sharp hierarchy and tactile motion.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#works"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FA6121] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FFFDF7] shadow-sm transition-all duration-150 hover:bg-[#E55114] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF]"
            >
              <span>Explore Live Works</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-lg border border-[#1D1508]/25 dark:border-[#FDF2CE]/25 bg-[#FFFDF7] dark:bg-[#1B160F] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#1D1508] dark:text-[#FAF7F0] transition-all duration-150 hover:border-[#1D1508] dark:hover:border-[#FDF2CE] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF]"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#FA6121]" />
            </button>
          </div>
        </div>

        {/* Mature Studio Proof Board: Live Preview of Victor's 3 Real Shipped Sites */}
        <div className="relative mt-9 sm:mt-11">
          <div className="flex items-end justify-between">
            <div className="folder-tab-shape inline-flex items-center gap-2.5 bg-[#FA6121] pl-5 pr-10 pt-2 pb-1.5 text-[#FDF2CE]">
              <span className="font-mono text-[11px] font-bold tracking-wider uppercase whitespace-nowrap">
                00 · LIVE WORK ARCHIVE · 2026
              </span>
            </div>
            <div className="hidden sm:block font-mono text-[11px] text-[#6C604C] dark:text-[#A99F8D] pb-1.5 pr-2">
              Hover or click any live build to inspect
            </div>
          </div>

          <div className="relative rounded-b-2xl rounded-tr-2xl finflo-orange-waves p-5 sm:p-7 lg:p-8 shadow-[0_22px_50px_rgba(29,21,8,0.16)]">
            <div
              aria-hidden="true"
              className="washi-tape pointer-events-none hidden sm:block absolute -top-3 right-10 z-30 h-6 w-20 rotate-[14deg]"
            />

            {/* 3 Mature Taped Studio Browser Prints of Victor's Actual Shipped Websites */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {SHIPPED_PROJECTS.map((project, idx) => {
                const isFocused = hoveredId === project.id;
                const tiltClass =
                  idx === 0
                    ? 'md:-rotate-[1.2deg]'
                    : idx === 1
                      ? 'md:rotate-[0.6deg]'
                      : 'md:rotate-[1.2deg]';

                return (
                  <motion.div
                    key={project.id}
                    onMouseEnter={() => setHoveredId(project.id)}
                    whileHover={{ y: -5, rotate: 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className={`group relative flex flex-col rounded-xl bg-[#FFFDF7] p-2.5 text-[#1D1508] shadow-[0_18px_36px_rgba(29,21,8,0.22)] border-2 transition-colors ${tiltClass} ${
                      isFocused ? 'border-[#1D1508]' : 'border-[#FFFDF7]'
                    }`}
                  >
                    {/* Washi tape pinning each studio print */}
                    <div
                      aria-hidden="true"
                      className="washi-tape pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-16"
                    />

                    {/* Real Website Screenshot */}
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      aria-label={`Inspect ${project.folderTitle} case study`}
                      className="block w-full overflow-hidden rounded-lg bg-[#14110D] aspect-[16/10] focus-visible:outline-2 focus-visible:outline-[#2F6BFF]"
                    >
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    {/* Clean Unboxed Studio Caption Strip */}
                    <div className="mt-2.5 px-1 pb-0.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#1D1508] truncate">
                          {project.folderTitle}
                        </div>
                        <div className="font-mono text-[10px] font-medium text-[#6C604C] truncate">
                          {project.visualStyleTag}
                        </div>
                      </div>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.folderTitle} live website`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#1D1508] text-[#FDF2CE] transition-colors hover:bg-[#FA6121] hover:text-[#FFFDF7]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Unified Studio Proof Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#FDF2CE]/28 pt-4 text-[#FDF2CE]">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold">
                <span className="uppercase tracking-wider">
                  Active Preview: {activePreview.folderTitle}
                </span>
                <span aria-hidden="true">·</span>
                <span className="opacity-90">{activePreview.visualStyleTag}</span>
              </div>

              <button
                type="button"
                onClick={() => onOpenProject(activePreview)}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFFDF7] underline decoration-[#F5CE46] decoration-2 underline-offset-4 hover:text-[#F5CE46] transition-colors"
              >
                <span>Read Case Study</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
