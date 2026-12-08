import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { PROCESS_NOTES, type ProcessNote } from '../data/portfolioData';

interface CollaborateSectionProps {
  onOpenContact: () => void;
  onOpenNote: (note: ProcessNote) => void;
  onOpenResume: () => void;
}

type RowId = 'freelance' | 'notes' | 'resume';

export function CollaborateSection({
  onOpenContact,
  onOpenNote,
  onOpenResume,
}: CollaborateSectionProps) {
  const [activeRow, setActiveRow] = useState<RowId>('notes');

  return (
    <section
      id="collaborate"
      className="mx-auto max-w-[1200px] px-5 sm:px-10 pt-4 pb-20 sm:pb-28"
    >
      <div className="mb-5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6C604C] dark:text-[#A99F8D]">
        04 · Process Notes &amp; Collaboration
      </div>

      <div className="flex flex-col border-t border-[#1D1508]/16 dark:border-[#FDF2CE]/16">
        {/* Row 1: OPEN FOR FREELANCE & PRODUCT ROLES */}
        <div
          onMouseEnter={() => setActiveRow('freelance')}
          className={`group relative transition-colors duration-200 ${
            activeRow === 'freelance'
              ? 'my-3 rounded-2xl finflo-dark-waves text-[#FDF2CE] px-6 sm:px-9 py-7 sm:py-8 shadow-[0_18px_40px_rgba(29,21,8,0.16)] border border-[#FDF2CE]/10'
              : 'border-b border-[#1D1508]/16 dark:border-[#FDF2CE]/16 px-4 sm:px-8 py-7 sm:py-8 text-[#1D1508] dark:text-[#FAF7F0]'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4">
            <div className="md:col-span-3">
              <h3 className="font-display uppercase text-2xl sm:text-[26px] leading-[0.98] tracking-wide">
                FREELANCE &amp;
                <br />
                PRODUCT ROLES
              </h3>
            </div>
            <div className="md:col-span-7">
              <p
                className={`text-[13.5px] leading-relaxed max-w-[350px] ${
                  activeRow === 'freelance'
                    ? 'text-[#D8CEBC]'
                    : 'text-[#4E4433] dark:text-[#C5BAA7]'
                }`}
              >
                Available for end-to-end web and mobile product design, frontend
                engineering, and brand-tailored websites.
              </p>
            </div>
            <div className="md:col-span-2 flex md:justify-end">
              <button
                type="button"
                onClick={onOpenContact}
                aria-label="Inquire about freelance or product roles"
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF] ${
                  activeRow === 'freelance'
                    ? 'bg-[#FA6121] text-[#1D1508] hover:bg-[#FF7338]'
                    : 'border border-[#1D1508]/35 dark:border-[#FDF2CE]/35 text-[#1D1508] dark:text-[#FAF7F0] hover:bg-[#1D1508] hover:text-[#FDF2CE] dark:hover:bg-[#FA6121] dark:hover:text-[#1D1508] dark:hover:border-[#FA6121]'
                }`}
              >
                {activeRow === 'freelance' ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: DESIGN & WORKFLOW NOTES */}
        <div
          onMouseEnter={() => setActiveRow('notes')}
          className="relative my-4"
        >
          <div className="folder-tab-shape inline-flex items-center gap-2 bg-[#1D1508] dark:bg-[#231B11] pl-5 pr-9 pt-2 pb-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#F5CE46]">
            <span>STUDIO JOURNAL · VICTOR Y.K</span>
          </div>

          <div
            className={`relative rounded-b-2xl rounded-tr-2xl transition-all duration-200 px-6 sm:px-9 py-8 sm:py-10 border border-[#FDF2CE]/10 ${
              activeRow === 'notes'
                ? 'finflo-dark-waves text-[#FDF2CE] shadow-[0_20px_46px_rgba(29,21,8,0.18)]'
                : 'bg-[#1D1508]/95 text-[#FDF2CE] shadow-[0_14px_30px_rgba(29,21,8,0.12)]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
              <div className="lg:col-span-3">
                <h3 className="font-display uppercase text-2xl sm:text-[26px] leading-[0.98] tracking-wide text-[#FDF2CE]">
                  DESIGN &amp;
                  <br />
                  PROCESS NOTES
                </h3>
              </div>

              <div className="lg:col-span-3">
                <p className="text-[13px] leading-relaxed text-[#D8CEBC] max-w-[235px]">
                  Notes on adapting visual language to each brand, pairing human
                  taste with AI tools, and shipping tactile UI.
                </p>
              </div>

              {/* Floating Taped-Down Polaroid Notes Card */}
              <div className="lg:col-span-5 relative z-20 lg:-my-12">
                <motion.div
                  whileHover={{ rotate: -0.8, y: -3 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="relative origin-center lg:-rotate-[2.2deg] rounded-2xl bg-[#FFFDF7] p-5 sm:p-6 text-[#1D1508] shadow-[0_22px_48px_rgba(0,0,0,0.3)] border border-[#1D1508]/10"
                >
                  <div
                    aria-hidden="true"
                    className="washi-tape pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-24 rotate-[1.5deg]"
                  />

                  <div className="flex items-center justify-between border-b border-[#1D1508]/10 pb-3 mb-3">
                    <span className="text-[13px] font-bold tracking-[-0.01em] text-[#1D1508]">
                      Read Studio Notes
                    </span>
                    <span className="font-mono text-[10px] font-semibold uppercase text-[#6C604C]">
                      2 Essays
                    </span>
                  </div>

                  <div className="flex flex-col divide-y divide-[#1D1508]/8">
                    {PROCESS_NOTES.map((note) => (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => onOpenNote(note)}
                        className="group flex w-full items-center justify-between gap-3.5 py-3 first:pt-1 last:pb-1 text-left transition-colors hover:bg-[#FAF7F0] rounded-lg px-2 -mx-2 focus-visible:outline-2 focus-visible:outline-[#2F6BFF]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="shrink-0 rounded-md bg-white p-1 pb-2 shadow-sm border border-[#1D1508]/10">
                            <div className="h-10 w-10 overflow-hidden rounded-[3px] bg-[#1D1508]">
                              <img
                                src={note.thumbnail}
                                alt={note.title}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                              />
                            </div>
                          </div>
                          <div className="min-w-0">
                            <div className="text-[12.5px] font-bold leading-snug text-[#1D1508] group-hover:text-[#FA6121] transition-colors">
                              {note.title}
                            </div>
                            <div className="mt-0.5 text-[11px] font-medium text-[#6C604C]">
                              <span className="font-semibold text-[#FA6121]">
                                {note.topic}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0 text-right tabular-nums pl-2">
                          <div className="font-mono text-[10px] font-semibold uppercase text-[#6C604C]">
                            {note.month}
                          </div>
                          <div className="text-xl font-extrabold leading-none text-[#1D1508]">
                            {note.day}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div className="lg:col-span-1 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => onOpenNote(PROCESS_NOTES[0])}
                  aria-label="Open first process note"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FA6121] text-[#1D1508] transition-all duration-150 hover:bg-[#FF7338] hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDF2CE]"
                >
                  <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: RÉSUMÉ & CV DOWNLOAD */}
        <div
          onMouseEnter={() => setActiveRow('resume')}
          className={`group relative transition-colors duration-200 ${
            activeRow === 'resume'
              ? 'my-3 rounded-2xl finflo-dark-waves text-[#FDF2CE] px-6 sm:px-9 py-7 sm:py-8 shadow-[0_18px_40px_rgba(29,21,8,0.16)] border border-[#FDF2CE]/10'
              : 'border-t border-b border-[#1D1508]/16 dark:border-[#FDF2CE]/16 px-4 sm:px-8 py-7 sm:py-8 text-[#1D1508] dark:text-[#FAF7F0]'
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4">
            <div className="md:col-span-3">
              <h3 className="font-display uppercase text-2xl sm:text-[26px] leading-[0.98] tracking-wide">
                RÉSUMÉ &amp;
                <br />
                CV SNAPSHOT
              </h3>
            </div>
            <div className="md:col-span-7">
              <p
                className={`text-[13.5px] leading-relaxed max-w-[340px] ${
                  activeRow === 'resume'
                    ? 'text-[#D8CEBC]'
                    : 'text-[#4E4433] dark:text-[#C5BAA7]'
                }`}
              >
                Inspect Victor Yakub&apos;s FUNAAB Software Engineering
                background, shipped links, and download a clean résumé copy.
              </p>
            </div>
            <div className="md:col-span-2 flex md:justify-end">
              <button
                type="button"
                onClick={onOpenResume}
                aria-label="Open Victor Yakub's résumé snapshot"
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF] ${
                  activeRow === 'resume'
                    ? 'bg-[#FA6121] text-[#1D1508] hover:bg-[#FF7338]'
                    : 'border border-[#1D1508]/35 dark:border-[#FDF2CE]/35 text-[#1D1508] dark:text-[#FAF7F0] hover:bg-[#1D1508] hover:text-[#FDF2CE] dark:hover:bg-[#FA6121] dark:hover:text-[#1D1508] dark:hover:border-[#FA6121]'
                }`}
              >
                {activeRow === 'resume' ? (
                  <ArrowUpRight className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
