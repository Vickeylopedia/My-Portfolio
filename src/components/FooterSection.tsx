import { ArrowUpRight, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { useState } from 'react';
import { CONTACT_EMAIL, SHIPPED_PROJECTS } from '../data/portfolioData';

interface FooterSectionProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

const FOOTER_LINKS = [
  { label: 'Selected Works', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Process & Stack', href: '#craft' },
  { label: 'Process Notes', href: '#collaborate' },
];

export function FooterSection({
  onOpenContact,
  onOpenResume,
}: FooterSectionProps) {
  const [copied, setCopied] = useState(false);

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
    <footer
      id="contact-footer"
      className="w-full finflo-dark-ruled text-[#FDF2CE] pt-16 sm:pt-24 pb-12 sm:pb-16 border-t border-[#FDF2CE]/10"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-10">
        {/* Top Row: Selection-Framed Display Statement + Pinned Butter-Yellow Contact Note */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10">
          <div className="lg:col-span-8">
            <div className="relative inline-block border-[1.5px] border-[#2F6BFF] px-5 sm:px-7 py-4">
              <span
                aria-hidden="true"
                className="absolute -left-[5px] -top-[5px] h-2.5 w-2.5 border-[1.5px] border-[#2F6BFF] bg-[#16110A]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-[5px] -top-[5px] h-2.5 w-2.5 border-[1.5px] border-[#2F6BFF] bg-[#16110A]"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[5px] -bottom-[5px] h-2.5 w-2.5 border-[1.5px] border-[#2F6BFF] bg-[#16110A]"
              />
              <span
                aria-hidden="true"
                className="absolute -right-[5px] -bottom-[5px] h-2.5 w-2.5 border-[1.5px] border-[#2F6BFF] bg-[#16110A]"
              />

              <h2 className="font-display uppercase text-[#FDF2CE] text-[clamp(2.6rem,6vw,5.25rem)] leading-[0.9] tracking-[-0.005em]">
                LET&apos;S BUILD SOMETHING
                <br />
                MEMORABLE TOGETHER
              </h2>
            </div>

            {/* Direct Zero-Friction Email Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Project%20Inquiry%20for%20Victor%20Yakub`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#FDF2CE]/20 bg-[#221A10] px-4 py-2 font-mono text-xs font-semibold text-[#FDF2CE] transition-colors hover:border-[#FA6121] hover:text-[#FA6121]"
              >
                <Mail className="h-3.5 w-3.5 text-[#FA6121]" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#FDF2CE]/20 px-3.5 py-2 font-mono text-xs font-semibold text-[#D6CCBA] transition-colors hover:border-[#F5CE46] hover:text-[#F5CE46]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#7AE0A4]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Pinned Butter-Yellow Contact Note Card */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="relative w-full max-w-[325px] rotate-[1.4deg] rounded-xl bg-[#F6E299] p-6 text-[#1D1508] shadow-[0_20px_44px_rgba(0,0,0,0.35)]">
              <div
                aria-hidden="true"
                className="washi-tape pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-20 -rotate-[2deg]"
              />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#6C5214]">
                    Say Hello · Victor Y.K
                  </div>
                  <p className="mt-2 text-xs font-semibold leading-relaxed text-[#2C2311]">
                    Have a brand website, web app, or product idea in mind? Send
                    a note—I handle visual design and frontend engineering end
                    to end.
                  </p>
                </div>

                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 64 64"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 text-[#FA6121]"
                >
                  <path
                    d="M32 3C33.1 19.6 44.4 30.9 61 32C44.4 33.1 33.1 44.4 32 61C30.9 44.4 19.6 33.1 3 32C19.6 30.9 30.9 19.6 32 3Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <button
                type="button"
                onClick={onOpenContact}
                className="mt-5 inline-flex w-full items-center justify-between rounded-md bg-[#1D1508] px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#FDF2CE] transition-colors hover:bg-[#FA6121] hover:text-[#FFFDF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF]"
              >
                <span>Open Project Form</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Metadata Grid */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-12 items-end gap-10 border-t border-[#FDF2CE]/12 pt-8">
          {/* Left: Real Live Project Links + Copyright 2026 */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs font-semibold text-[#FDF2CE]">
              {SHIPPED_PROJECTS.map((project) => (
                <a
                  key={project.id}
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#FA6121]"
                >
                  <span>{project.folderTitle}</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              ))}
            </div>
            <p className="font-mono text-[11px] text-[#8E8473]">
              ©2026 Victor Yakub (Victor Y.K) · Frontend Developer &amp; UI/UX
              Designer
            </p>
          </div>

          {/* Center: Abeokuta, Nigeria Coordinates */}
          <div className="md:col-span-4 flex items-center gap-10">
            <div>
              <div className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-[#A39886]">
                Abeokuta · Lat
              </div>
              <div className="mt-0.5 font-mono text-lg font-bold tracking-wider text-[#FA6121] tabular-nums">
                7.1475° N
              </div>
            </div>
            <div>
              <div className="font-mono text-[10.5px] font-medium uppercase tracking-wider text-[#A39886]">
                Nigeria · Long
              </div>
              <div className="mt-0.5 font-mono text-lg font-bold tracking-wider text-[#FA6121] tabular-nums">
                3.3619° E
              </div>
            </div>
          </div>

          {/* Right: Navigation + Résumé */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-2">
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[11.5px] font-medium text-[#C5BAA7] transition-colors hover:text-[#FA6121] whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenResume}
              className="text-[11.5px] font-semibold text-[#F5CE46] transition-colors hover:text-[#FA6121] text-left md:text-right whitespace-nowrap"
            >
              View &amp; Download Résumé
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
