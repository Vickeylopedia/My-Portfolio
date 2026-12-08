import { Plus } from 'lucide-react';
import { PROCESS_STEPS, STACK_GROUPS } from '../data/portfolioData';

export function CraftStackSection() {
  return (
    <section
      id="craft"
      className="mx-auto max-w-[1200px] px-5 sm:px-10 pt-14 sm:pt-20 pb-14 sm:pb-20"
    >
      <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6C604C] dark:text-[#A99F8D] mb-3">
        03 · Process &amp; Core Tech Stack
      </div>

      {/* Top Heading + Right Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="lg:col-span-8">
          <h2 className="font-display uppercase text-[#1D1508] dark:text-[#FAF7F0] text-[clamp(2.55rem,5vw,4.5rem)] leading-[0.91] tracking-[-0.01em] text-balance">
            HOW I DESIGN, PROTOTYPE
            <br />
            &amp; <span className="text-[#FA6121]">SHIP TO PRODUCTION</span>.
          </h2>
        </div>

        <div className="lg:col-span-4 lg:pt-3 flex items-start gap-3.5">
          <Plus
            aria-hidden="true"
            className="mt-1 h-4 w-4 shrink-0 text-[#FA6121] stroke-[2.5]"
          />
          <p className="text-[13.5px] leading-[1.68] text-[#4E4433] dark:text-[#C5BAA7]">
            Everything scannable at a glance—my 4-step workflow from concept to
            deployed URL, and the design and engineering stack behind every
            project.
          </p>
        </div>
      </div>

      {/* 4-Step Scannable Process Strip */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PROCESS_STEPS.map((item) => (
          <div
            key={item.step}
            className="relative rounded-xl border border-[#1D1508]/12 dark:border-[#FDF2CE]/12 bg-[#FFFDF7] dark:bg-[#19140E] p-5 paper-card-shadow flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#FA6121] tabular-nums">
                  {item.step}.
                </span>
                <span className="font-mono text-[10.5px] font-medium text-[#6C604C] dark:text-[#A99F8D]">
                  {item.tools}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl uppercase tracking-wide text-[#1D1508] dark:text-[#FAF7F0]">
                {item.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.62] text-[#4E4433] dark:text-[#C5BAA7]">
                {item.summary}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Immediately Scannable 3-Column Tech Stack Matrix */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
        {STACK_GROUPS.map((group) => (
          <div
            key={group.id}
            className="relative rounded-2xl border border-[#1D1508]/12 dark:border-[#FDF2CE]/12 bg-[#FFFDF7] dark:bg-[#19140E] p-6 paper-card-shadow"
          >
            <div
              aria-hidden="true"
              className="washi-tape pointer-events-none absolute -top-2.5 right-6 h-4 w-14 rotate-[4deg]"
            />

            <div className="flex items-center justify-between gap-2 border-b border-[#1D1508]/10 dark:border-[#FDF2CE]/10 pb-3.5">
              <div>
                <h3 className="font-display text-2xl uppercase tracking-wide text-[#1D1508] dark:text-[#FAF7F0]">
                  {group.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#6C604C] dark:text-[#A99F8D]">
                  {group.subtitle}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="h-3 w-3 rounded-sm shrink-0"
                style={{ backgroundColor: group.accentColor }}
              />
            </div>

            <ul className="mt-4 space-y-3.5">
              {group.items.map((skill) => (
                <li key={skill.name}>
                  <div className="text-sm font-bold text-[#1D1508] dark:text-[#FAF7F0]">
                    {skill.name}
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-[#5E5442] dark:text-[#B8AE9C]">
                    {skill.note}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
