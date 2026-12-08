import {
  ABOUT_BIO_PARAGRAPHS,
  ABOUT_STICKY_HIGHLIGHTS,
  EXPERIENCE_TIMELINE,
} from '../data/portfolioData';

const STICKY_TONES = {
  sky: 'bg-[#D3E2FA] text-[#17253D] -rotate-[1.4deg]',
  butter: 'bg-[#F6E299] text-[#2B220B] rotate-[1.2deg]',
  mint: 'bg-[#CBE6D0] text-[#14301E] -rotate-[0.8deg]',
} as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-[1200px] px-5 sm:px-10 pt-14 sm:pt-20 pb-14 sm:pb-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Left Column: Headline + Authentic Education & Experience Timeline */}
        <div className="lg:col-span-5">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6C604C] dark:text-[#A99F8D]">
            02 · About &amp; Background
          </div>

          <h2 className="mt-3 font-display uppercase text-[#1D1508] dark:text-[#FAF7F0] text-[clamp(2.5rem,4.5vw,4.1rem)] leading-[0.93] tracking-[-0.01em] text-balance">
            HUMAN <span className="text-[#FA6121]">DESIGN TASTE</span>,
            <br />
            CLEAN CODE &amp;
            <br />
            AI VELOCITY.
          </h2>

          {/* Real Education & Shipping Timeline (replaces decorative chart) */}
          <div className="mt-8 sm:mt-10 space-y-4">
            {EXPERIENCE_TIMELINE.map((item, idx) => (
              <div
                key={item.id}
                className="relative rounded-xl border border-[#1D1508]/12 dark:border-[#FDF2CE]/12 bg-[#FFFDF7] dark:bg-[#19140E] p-5 paper-card-shadow transition-colors duration-200"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex h-6 min-w-[28px] items-center justify-center rounded px-1.5 font-mono text-[11px] font-bold text-white"
                    style={{ backgroundColor: item.accentColor }}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[#6C604C] dark:text-[#A99F8D] tabular-nums">
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-3 text-[15px] font-bold text-[#1D1508] dark:text-[#FAF7F0]">
                  {item.title}
                </h3>
                <div className="mt-0.5 font-mono text-[11px] font-semibold text-[#FA6121]">
                  {item.org}
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.65] text-[#4E4433] dark:text-[#C5BAA7]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Full Dedicated About Narrative Sheet + 3 Honest Sticky-Note Highlights */}
        <div className="lg:col-span-7 lg:pl-4">
          <div className="relative rounded-2xl border border-[#1D1508]/14 dark:border-[#FDF2CE]/14 bg-[#FFFDF7] dark:bg-[#19140E]/95 p-7 sm:p-10 paper-card-shadow backdrop-blur-sm">
            <div
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-24 -rotate-[1.2deg]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1D1508]/10 dark:border-[#FDF2CE]/10 pb-4 mb-6">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#FA6121]">
                  About · Victor Yakub (Victor Y.K)
                </div>
                <div className="mt-1 text-xs font-medium text-[#6C604C] dark:text-[#A99F8D]">
                  Software Engineering · Federal University of Agriculture,
                  Abeokuta (FUNAAB)
                </div>
              </div>
              <div className="font-mono text-[11px] font-semibold text-[#1D1508] dark:text-[#FAF7F0] tabular-nums">
                Nigeria · WAT (UTC+1)
              </div>
            </div>

            <div className="space-y-5 text-[15px] sm:text-[15.5px] leading-[1.78] text-[#2C2314] dark:text-[#DDD4C4]">
              <p className="font-medium text-[#1D1508] dark:text-[#FFFDF7]">
                {ABOUT_BIO_PARAGRAPHS[0]}
              </p>
              <p>{ABOUT_BIO_PARAGRAPHS[1]}</p>
              <p className="font-medium text-[#1D1508] dark:text-[#FFFDF7]">
                {ABOUT_BIO_PARAGRAPHS[2]}
              </p>
            </div>
          </div>

          {/* 3 Honest Archival Sticky-Note Highlights */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ABOUT_STICKY_HIGHLIGHTS.map((stat) => (
              <div
                key={stat.caption}
                className={`relative rounded-lg px-4 pt-5 pb-4 paper-card-shadow transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${STICKY_TONES[stat.tone]}`}
              >
                <div
                  aria-hidden="true"
                  className="washi-tape pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 h-3.5 w-12"
                />
                <div className="font-mono text-2xl sm:text-[24px] font-bold tracking-tight leading-none tabular-nums">
                  {stat.metric}
                </div>
                <p className="mt-2 text-[11.5px] font-medium leading-snug opacity-85">
                  {stat.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
