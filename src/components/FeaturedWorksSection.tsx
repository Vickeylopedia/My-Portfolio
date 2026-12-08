import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { SHIPPED_PROJECTS, type ShippedProject } from '../data/portfolioData';

interface FeaturedWorksSectionProps {
  onOpenProject: (project: ShippedProject) => void;
}

const THEME_STYLES: Record<
  ShippedProject['theme'],
  {
    surface: string;
    tabBg: string;
    tabText: string;
    dateText: string;
    headingText: string;
    bodyText: string;
    boldText: string;
    metaText: string;
    primaryBtn: string;
    secondaryBtn: string;
    prevBtn: string;
    nextBtn: string;
  }
> = {
  espresso: {
    surface: 'finflo-dark-waves',
    tabBg: 'bg-[#1D1508]',
    tabText: 'text-[#FDF2CE]',
    dateText: 'text-[#F5CE46]',
    headingText: 'text-[#FDF2CE]',
    bodyText: 'text-[#C2B7A4]',
    boldText: 'text-[#FDF2CE]',
    metaText: 'text-[#A89D8A]',
    primaryBtn: 'bg-[#FA6121] text-[#1D1508] hover:bg-[#FF753B]',
    secondaryBtn:
      'border border-[#FDF2CE]/35 text-[#FDF2CE] hover:border-[#FDF2CE] hover:bg-[#FDF2CE]/10',
    prevBtn:
      'border border-[#FDF2CE]/40 text-[#FDF2CE] hover:border-[#FDF2CE] hover:bg-[#FDF2CE]/10',
    nextBtn: 'bg-[#FA6121] text-[#1D1508] hover:bg-[#FF7338]',
  },
  gold: {
    surface: 'finflo-gold-waves',
    tabBg: 'bg-[#F4CE4C]',
    tabText: 'text-[#1D1508]',
    dateText: 'text-[#5C4105]',
    headingText: 'text-[#1D1508]',
    bodyText: 'text-[#3A2F11]',
    boldText: 'text-[#1D1508]',
    metaText: 'text-[#5C4918]',
    primaryBtn: 'bg-[#1D1508] text-[#FDF2CE] hover:bg-[#2E230F]',
    secondaryBtn:
      'border border-[#1D1508]/35 text-[#1D1508] hover:border-[#1D1508] hover:bg-[#1D1508]/8',
    prevBtn:
      'border border-[#1D1508]/35 text-[#1D1508] hover:border-[#1D1508] hover:bg-[#1D1508]/8',
    nextBtn: 'bg-[#1D1508] text-[#FDF2CE] hover:bg-[#2F2411]',
  },
  orange: {
    surface: 'finflo-orange-waves',
    tabBg: 'bg-[#FA6121]',
    tabText: 'text-[#FFFDF7]',
    dateText: 'text-[#FDF2CE]',
    headingText: 'text-[#FFFDF7]',
    bodyText: 'text-[#FFE9D8]',
    boldText: 'text-[#FFFDF7]',
    metaText: 'text-[#FFE0C9]',
    primaryBtn: 'bg-[#1D1508] text-[#FDF2CE] hover:bg-[#2E230F]',
    secondaryBtn:
      'border border-[#FFFDF7]/45 text-[#FFFDF7] hover:border-[#FFFDF7] hover:bg-[#FFFDF7]/15',
    prevBtn:
      'border border-[#FFFDF7]/50 text-[#FFFDF7] hover:border-[#FFFDF7] hover:bg-[#FFFDF7]/15',
    nextBtn: 'bg-[#1D1508] text-[#FDF2CE] hover:bg-[#2F2411]',
  },
};

export function FeaturedWorksSection({
  onOpenProject,
}: FeaturedWorksSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SHIPPED_PROJECTS[activeIndex];
  const nextProject =
    SHIPPED_PROJECTS[(activeIndex + 1) % SHIPPED_PROJECTS.length];
  const styles = THEME_STYLES[current.theme];
  const nextStyles = THEME_STYLES[nextProject.theme];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + SHIPPED_PROJECTS.length) % SHIPPED_PROJECTS.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SHIPPED_PROJECTS.length);
  };

  return (
    <section
      id="works"
      className="mx-auto max-w-[1200px] px-5 sm:px-10 pt-10 sm:pt-14 pb-12 sm:pb-16"
    >
      {/* Section Header */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6C604C] dark:text-[#A99F8D]">
            01 · Live Shipped Projects
          </div>
          <h2 className="mt-2 font-display uppercase text-[#1D1508] dark:text-[#FAF7F0] text-[clamp(2.4rem,4.5vw,3.9rem)] leading-[0.93]">
            SELECTED <span className="text-[#FA6121]">WORKS</span>
          </h2>
        </div>
        <div className="font-mono text-[11px] text-[#6C604C] dark:text-[#A99F8D]">
          Real deployed websites · Click any folder or live URL
        </div>
      </div>

      {/* Beveled Manila Folder Tab Bar */}
      <div
        className="flex flex-wrap items-end gap-1.5 pl-1"
        role="tablist"
        aria-label="Shipped portfolio projects"
      >
        {SHIPPED_PROJECTS.map((project, idx) => {
          const isActive = idx === activeIndex;
          const tabStyle = THEME_STYLES[project.theme];
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              className={`folder-tab-shape relative inline-flex items-center gap-2 pl-4 sm:pl-5 pr-8 sm:pr-10 pt-2.5 pb-2 font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF] ${
                isActive
                  ? `${tabStyle.tabBg} ${tabStyle.tabText} z-20 translate-y-[1px]`
                  : 'bg-[#E9E2D0] dark:bg-[#231D15] text-[#4E4433] dark:text-[#C5BAA7] hover:bg-[#DFD6C0] dark:hover:bg-[#2D251B] z-10'
              }`}
            >
              <span>{project.folderCode}</span>
              <span className="hidden sm:inline opacity-85">
                · {project.folderTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Main Project Folder */}
      <div
        className={`relative z-20 rounded-b-2xl rounded-tr-2xl ${styles.surface} p-6 sm:p-10 lg:p-11 overflow-hidden shadow-[0_22px_50px_rgba(29,21,8,0.18)] border border-[#FDF2CE]/8 transition-colors duration-300`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            {/* Left Column: Honest Delivery Info, Stack, Live Site & Case Study CTAs */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <div
                  className={`flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider ${styles.dateText}`}
                >
                  <span>{current.statusLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{current.domainDisplay}</span>
                </div>

                <h3
                  className={`mt-2 font-display uppercase text-4xl sm:text-[50px] leading-[0.93] tracking-wide ${styles.headingText}`}
                >
                  {current.headingTop} {current.headingBottom}
                </h3>

                <p
                  className={`mt-4 text-[14px] leading-[1.7] ${styles.bodyText}`}
                >
                  {current.leadBefore}
                  <strong className={`font-semibold ${styles.boldText}`}>
                    {current.leadBold}
                  </strong>
                  {current.leadAfter}
                </p>

                {/* Clean unboxed stack metadata */}
                <div
                  className={`mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-medium ${styles.metaText}`}
                >
                  {current.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Honest Concrete Project Facts Strip */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                {current.facts.map((fact, idx) => (
                  <div
                    key={fact.label}
                    className={`rounded-xl p-3.5 text-[#1D1508] shadow-md ${
                      idx === 2 ? 'bg-[#F6E299]' : 'bg-[#FFFDF7]'
                    }`}
                  >
                    <div className="font-mono text-lg sm:text-xl font-bold leading-none">
                      {fact.value}
                    </div>
                    <div className="mt-1.5 text-[10.5px] font-medium leading-tight text-[#5E5442]">
                      {fact.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Row: Live Site Link + Inspect Case Study + Folder Arrows */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={current.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF] ${styles.primaryBtn}`}
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenProject(current)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF] ${styles.secondaryBtn}`}
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous shipped project"
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF] ${styles.prevBtn}`}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next shipped project"
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF] ${styles.nextBtn}`}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Taped Showcase Preview Card */}
            <div className="lg:col-span-6">
              <div className="group relative block w-full">
                <div
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 -left-3 z-20 h-5 w-16 -rotate-[28deg]"
                />
                <div
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2.5 -right-3 z-20 h-5 w-16 rotate-[28deg]"
                />

                <div className="overflow-hidden rounded-xl border-4 border-[#FFFDF7] bg-[#14110D] shadow-[0_22px_44px_rgba(0,0,0,0.34)]">
                  <button
                    type="button"
                    onClick={() => onOpenProject(current)}
                    aria-label={`Inspect case study for ${current.folderTitle}`}
                    className="block w-full aspect-[16/10] overflow-hidden focus-visible:outline-2 focus-visible:outline-[#2F6BFF]"
                  >
                    <img
                      src={current.image}
                      alt={current.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="flex items-center justify-between gap-3 bg-[#FFFDF7] px-4 py-2.5 text-[#1D1508]">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider truncate">
                      {current.folderTitle} · {current.domainDisplay}
                    </span>
                    <a
                      href={current.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#FA6121] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Layered Peeking Next Project Folder Bar */}
      <button
        type="button"
        onClick={handleNext}
        className={`group relative z-10 -mt-3 mx-2 sm:mx-4 flex w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] items-center justify-between rounded-b-2xl px-6 sm:px-8 pt-6 pb-4 text-left transition-transform duration-200 hover:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF] ${nextStyles.surface} ${nextStyles.tabText}`}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-85">
            Next · {nextProject.folderCode}
          </span>
          <span className="font-display text-lg sm:text-xl uppercase tracking-wide">
            {nextProject.folderTitle}
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider">
          Open Folder
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
        </span>
      </button>
    </section>
  );
}
