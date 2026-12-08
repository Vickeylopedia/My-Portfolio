export interface StickyNoteHighlight {
  metric: string;
  caption: string;
  tone: 'sky' | 'butter' | 'mint';
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  org: string;
  summary: string;
  accentColor: string;
}

export interface ShippedProject {
  id: string;
  folderCode: string;
  folderTitle: string;
  statusLabel: string;
  visualStyleTag: string;
  theme: 'espresso' | 'gold' | 'orange';
  dateLabel: string;
  role: string;
  liveUrl: string;
  domainDisplay: string;
  headingTop: string;
  headingBottom: string;
  leadBefore: string;
  leadBold: string;
  leadAfter: string;
  image: string;
  imageAlt: string;
  facts: {
    label: string;
    value: string;
  }[];
  stack: string[];
  problem: string;
  solution: string;
  deliverables: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  tools: string;
}

export interface StackGroup {
  id: string;
  title: string;
  accentColor: string;
  subtitle: string;
  items: {
    name: string;
    note: string;
  }[];
}

export interface ProcessNote {
  id: string;
  title: string;
  topic: string;
  month: string;
  day: string;
  readTime: string;
  summary: string;
  takeaways: string[];
  thumbnail: string;
}

export const CONTACT_EMAIL = 'ykvictor3@gmail.com';

export const ABOUT_BIO_PARAGRAPHS = [
  'I’m Victor Yakub (Victor Y.K), a Frontend Developer and UI/UX Designer currently studying Software Engineering at the Federal University of Agriculture, Abeokuta (FUNAAB). My work treats design craft, clean frontend engineering, and modern AI-assisted workflows as one unified process—helping me take ideas from direction to deployed, memorable web and mobile experiences.',
  'Rather than forcing every brand into a single template, I adapt the visual language to the story—from textured dark editorial luxury and warm institutional clarity to expressive color, high-contrast glassmorphism, and tactile motion. Whether I’m shaping layouts in Figma or refining React, TypeScript, and modern CSS, I focus on the details users feel immediately: sharp typography, smooth micro-interactions, clear spatial hierarchy, and fast performance across every device.',
  'I believe AI is a multiplier for good design taste, not a replacement for it—and I use it alongside human art direction to explore bolder visual concepts, prototype rapidly, and bring polished interfaces to life.',
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    id: 'funaab',
    period: '2023 — Present',
    title: 'B.Sc. Software Engineering',
    org: 'Federal University of Agriculture, Abeokuta (FUNAAB)',
    summary:
      'Building strong foundations in software engineering, systems thinking, and problem solving while designing and shipping live client and campus websites.',
    accentColor: '#2F6BFF',
  },
  {
    id: 'freelance-builds',
    period: '2024 — 2026',
    title: 'Frontend Developer & UI/UX Designer',
    org: 'Independent & Client Commissions · Nigeria',
    summary:
      'End-to-end design and frontend engineering for event brands, schools, and campus communities—handling visual direction, responsive React/CSS builds, and live deployment.',
    accentColor: '#FA6121',
  },
  {
    id: 'ai-craft',
    period: 'Ongoing',
    title: 'Unified Design, Code & AI Prototyping',
    org: 'Visual Systems & Interactive Explorations',
    summary:
      'Combining Figma craft, modern CSS/React architecture, and AI-assisted iteration to move smoothly from bold visual concepts to fast, responsive production interfaces.',
    accentColor: '#1F8A5B',
  },
];

export const ABOUT_STICKY_HIGHLIGHTS: StickyNoteHighlight[] = [
  {
    metric: '3 Live Sites',
    caption: 'Distinct visual worlds—editorial dark, heritage light & bold color',
    tone: 'sky',
  },
  {
    metric: 'FUNAAB',
    caption: 'B.Sc. Software Engineering student based in Nigeria',
    tone: 'butter',
  },
  {
    metric: 'End-to-End',
    caption: 'Visual design, frontend code & AI-accelerated shipping as one',
    tone: 'mint',
  },
];

export const SHIPPED_PROJECTS: ShippedProject[] = [
  {
    id: 'shobowale-oluwakemi',
    folderCode: 'PROJECT 01',
    folderTitle: 'Shobowale Oluwakemi',
    statusLabel: 'Live Client Website',
    visualStyleTag: 'Editorial Dark & Gold',
    theme: 'espresso',
    dateLabel: 'SHIPPED · LUXURY EVENTS & PACKAGING',
    role: 'UI/UX Design & Frontend Development',
    liveUrl: 'https://shobale.vercel.app/',
    domainDisplay: 'shobale.vercel.app',
    headingTop: 'SHOBOWALE',
    headingBottom: 'OLUWAKEMI',
    leadBefore:
      'A bespoke brand website for Event Host, Chair Lady & Master of Ceremonies Shobowale Oluwakemi—covering weddings, traditional engagements, luxury bride-price packaging, and catering across Ogun State, Lagos, and nationwide. ',
    leadBold:
      'Built with textured charcoal surfaces, curved serif-and-sans editorial typography, and monochrome portrait framing accented with warm gold.',
    leadAfter:
      ' Engineered to turn first-time visitors into direct event bookings on mobile and desktop.',
    image: '/assets/aistudio/image_43ad3c5f.png',
    imageAlt: 'Live screenshot of Shobowale Oluwakemi Event Host and Master of Ceremonies website',
    facts: [
      { value: 'Live', label: 'Deployed on Vercel' },
      { value: 'Editorial', label: 'Textured Dark & Gold' },
      { value: 'Client', label: 'Ogun & Lagos Brand' },
    ],
    stack: ['Editorial UI', 'React', 'TypeScript', 'Modern CSS', 'Vercel'],
    problem:
      'An established event host and luxury packaging brand with over a decade of ceremonies needed a digital home that matched the warmth, poise, and prestige she brings in person.',
    solution:
      'I crafted an editorial dark textured canvas with curved display lettering around a crisp monochrome portrait, clear service navigation, and prominent booking calls-to-action.',
    deliverables: [
      'Bespoke editorial visual direction & custom curved typographic hero',
      'Clear navigation across Home, Events, Services, and Direct Booking',
      'Responsive production build deployed live on Vercel',
    ],
  },
  {
    id: 'brightview-schools',
    folderCode: 'PROJECT 02',
    folderTitle: 'Brightview Schools',
    statusLabel: 'Live Institutional Website',
    visualStyleTag: 'Warm Heritage & Light UI',
    theme: 'gold',
    dateLabel: 'SHIPPED · EDUCATION & ADMISSIONS',
    role: 'UI/UX Design & Frontend Development',
    liveUrl: 'https://brightviewschools.vercel.app/',
    domainDisplay: 'brightviewschools.vercel.app',
    headingTop: 'BRIGHTVIEW',
    headingBottom: 'SCHOOLS',
    leadBefore:
      'Official website for Brightview Schools ("Treading on the Success Path"), celebrating 15+ years of nurturing students with traditional values and modern pedagogy. ',
    leadBold:
      'Designed around welcoming forest-green and warm ivory heritage tones, clear admissions pathways, and approachable serif-led hierarchy.',
    leadAfter:
      ' Deployed on Vercel so parents can browse academics, gallery highlights, and apply cleanly from any device.',
    image: '/assets/aistudio/image_038fa7dc.png',
    imageAlt: 'Live screenshot of Brightview Schools institutional website',
    facts: [
      { value: 'Live', label: 'Deployed on Vercel' },
      { value: 'Heritage', label: 'Light & Forest Green' },
      { value: '15+ Yrs', label: 'School Story & Portal' },
    ],
    stack: ['Institutional UI', 'React', 'Responsive Layout', 'Modern CSS', 'Vercel'],
    problem:
      'Prospective parents needed an inviting, trustworthy school website where the institution’s heritage crest, campus environment, academic structure, and Apply Now action were clear right away.',
    solution:
      'I designed a warm, high-legibility light-mode interface pairing a clean pill-framed header with full-bleed campus photography, the official school crest, and bold Apply Now / Our Journey actions.',
    deliverables: [
      'Warm light-mode institutional identity & clear parent navigation',
      'Full-bleed campus hero framing with crest hierarchy and dual CTAs',
      'Responsive web build deployed to Vercel',
    ],
  },
  {
    id: 'mfmcf-funaab',
    folderCode: 'PROJECT 03',
    folderTitle: 'MFMCF FUNAAB',
    statusLabel: 'Live Campus Platform',
    visualStyleTag: 'Expressive Editorial Color',
    theme: 'orange',
    dateLabel: 'SHIPPED · CAMPUS COMMUNITY WEB',
    role: 'UI/UX Design & Frontend Development',
    liveUrl: 'https://mfmcf-website.pages.dev/',
    domainDisplay: 'mfmcf-website.pages.dev',
    headingTop: 'MFMCF',
    headingBottom: 'FUNAAB',
    leadBefore:
      'Digital home for the Mountain of Fire & Miracles Campus Fellowship chapter at FUNAAB—welcoming students with bold expressive typography ("Sincerely we Love you") and real campus photography. ',
    leadBold:
      'Pairs vibrant royal purple, warm gold italic display lettering, brutalist-framed navigation, and layered polaroid community snapshots.',
    leadAfter:
      ' Surfaces Sunday 7:30 AM Fellowship Auditorium info immediately and runs edge-fast on Cloudflare Pages.',
    image: '/assets/aistudio/image_5fa42d15.png',
    imageAlt: 'Live screenshot of MFMCF FUNAAB campus fellowship website',
    facts: [
      { value: 'Live', label: 'Cloudflare Pages' },
      { value: 'Expressive', label: 'Bold Color & Polaroids' },
      { value: 'FUNAAB', label: 'Campus Fellowship' },
    ],
    stack: ['Editorial Collage UI', 'Frontend Dev', 'Responsive CSS', 'Cloudflare Pages'],
    problem:
      'Campus fellowship websites often feel stiff or outdated—failing to capture the real warmth, energy, and welcoming family atmosphere students experience on Sundays at FUNAAB.',
    solution:
      'I built an expressive, human-centered layout with bold purple and warm gold typography, polaroid-framed community photography, and clear "Plan your first visit" & Sunday 7:30 AM service details.',
    deliverables: [
      'Expressive editorial hero with serif/italic display contrast & photo collage',
      'Dedicated Sermons, Gallery, News, Alumni & First-Visit navigation',
      'Fast edge-hosted deployment on Cloudflare Pages',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Brand-Fit Visual Direction',
    summary:
      'Match the aesthetic to the actual audience—editorial dark luxury, warm heritage light, bold expressive color, or crisp minimal UI.',
    tools: 'Art Direction · Typography',
  },
  {
    step: '02',
    title: 'Interface & Hierarchy Craft',
    summary:
      'Shape spatial rhythm, readable type scales, contrast, and responsive layouts in Figma before and during implementation.',
    tools: 'Figma · Visual Systems',
  },
  {
    step: '03',
    title: 'AI-Accelerated Exploration',
    summary:
      'Use AI as a multiplier for human taste to explore bolder layout concepts and turn ideas into interactive prototypes faster.',
    tools: 'AI Workflows · Prototyping',
  },
  {
    step: '04',
    title: 'Production Frontend & Motion',
    summary:
      'Build modular React and TypeScript interfaces with tactile micro-interactions, clean CSS, and reliable live deployments.',
    tools: 'React · TS · CSS · Motion',
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'design',
    title: 'Visual Craft & UI/UX',
    accentColor: '#FA6121',
    subtitle: 'Adaptable aesthetics tailored to each brand',
    items: [
      {
        name: 'Editorial & Brand Web Design',
        note: 'Luxury dark themes, warm heritage light modes & expressive color systems',
      },
      {
        name: 'Figma & Component Systems',
        note: 'Auto-layout grids, typographic hierarchies & interactive prototypes',
      },
      {
        name: 'Visual Hierarchy & Clarity',
        note: 'Turning complex content into intuitive, scannable user journeys',
      },
      {
        name: 'Dark Mode & Tactile Depth',
        note: 'Balanced contrast, subtle surfaces, glassmorphism & micro-details',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    accentColor: '#2F6BFF',
    subtitle: 'Clean, responsive, production-ready code',
    items: [
      { name: 'React & TypeScript', note: 'Modular, strictly typed functional components & state' },
      { name: 'Tailwind & Modern CSS', note: 'Fluid typography, CSS Grid, custom themes & polish' },
      { name: 'Tactile Motion', note: 'Smooth compositor micro-interactions & transitions' },
      { name: 'Vercel & Cloudflare Pages', note: 'Fast production hosting, SEO & cross-device QA' },
    ],
  },
  {
    id: 'unified',
    title: 'Unified Execution',
    accentColor: '#1F8A5B',
    subtitle: 'Design, engineering & AI working as one',
    items: [
      { name: 'End-to-End Ownership', note: 'One coherent flow from visual concept to live URL' },
      { name: 'AI-Assisted Prototyping', note: 'Rapid concept exploration guided by human taste' },
      { name: 'Software Engineering', note: 'FUNAAB B.Sc. grounding in clean structure & systems' },
      { name: 'Performance & Accessibility', note: 'Fast loads, legible contrast & keyboard usability' },
    ],
  },
];

export const PROCESS_NOTES: ProcessNote[] = [
  {
    id: 'adapting-visual-language',
    title: 'Adapting Visual Language to Every Brand—Not One Template',
    topic: 'Visual Craft & Art Direction',
    month: 'Note',
    day: '01',
    readTime: '3 min read · Craft Note',
    summary:
      'Why a luxury event host, a 15-year-old school, and a vibrant university fellowship should never share the same visual voice—and how choosing typography, color, and photography direction shapes trust before a user reads a paragraph.',
    takeaways: [
      'Start from the audience’s emotional expectation, not a trendy UI default.',
      'Let typography and layout structure carry personality across both light and dark themes.',
      'Keep calls-to-action unmistakable regardless of how expressive the hero becomes.',
    ],
    thumbnail: '/assets/aistudio/image_5fa42d15.png',
  },
  {
    id: 'ai-multiplier-taste',
    title: 'Why AI Is a Multiplier for Good Design Taste',
    topic: 'Unified Design & Code Workflow',
    month: 'Note',
    day: '02',
    readTime: '3 min read · Workflow Essay',
    summary:
      'How treating UI/UX design, frontend code, and AI-assisted prototyping as one continuous loop lets me test bolder concepts quickly while keeping human taste firmly in charge of typography, spacing, and tactile motion.',
    takeaways: [
      'Define typographic hierarchy and spatial rhythm first so AI amplifies clarity instead of noise.',
      'Move into real browser code early to feel responsive breakpoints and hover timing firsthand.',
      'Polish every transition, contrast ratio, and mobile state manually before shipping.',
    ],
    thumbnail: '/assets/aistudio/image_43ad3c5f.png',
  },
];
