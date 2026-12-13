import type { ShowcaseScreen, ShowcaseSplash } from '../components/FloatingMobileShowcase';

export type ProjectCategory = 'All Work' | 'Mobile' | 'Frontend' | 'Full-stack';

export interface DisciplineItem {
  index: string;
  title: string;
  targetSection: 'work' | 'experience';
  filterCategory?: ProjectCategory;
}

export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, 'All Work'>;
  sector: string;
  role: string;
  stack: string[];
  image: string;
  gallery: string[];
  imageAlt: string;
  floatingShowcase?: {
    gradient: string;
    splash?: ShowcaseSplash;
    screens: ShowcaseScreen[];
  };
  featuredSpan: 'wide' | 'standard';
  summary: string;
  outcomeHeadline: string;
  overview: string;
  architectureNote: string;
  userFocusNote: string;
  highlights: string[];
  metrics: ProjectHighlight[];
  links?: {
    live?: string;
    source?: string;
  };
  projectInquiryScope: string;
}

export interface SkillGroup {
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  capabilities: string[];
  focusPrinciple: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  points: string[];
  tags: string[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const PROFILE = {
  fullName: 'Hafizh Sulthan Bachtiyar',
  shortName: 'Hafizh Sulthan',
  roleTitle: 'Software Engineer',
  location: 'East Java, Indonesia',
  email: 'hafizhbachtiyar123@gmail.com',
  githubUrl: 'https://github.com/hafizhsul',
  githubHandle: '@hafizhsul',
  linkedinUrl: 'https://linkedin.com/in/hafizhsulthan',
  whatsappUrl: 'https://wa.me/6282235769474',
  portraitImage: '/assets/hafizh/portrait.webp',
  heroBackdropImage: '/assets/hafizh/hero-cutout.png',
  education: {
    degree: "Associate's Degree in Information Technology (D3 Teknologi Informasi)",
    institution: 'Politeknik Negeri Madiun',
    details: '2021 – 2024 · GPA 3.67 / 4.00 · MSIB Batch 6',
  },
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', handle: '@hafizhsul', href: 'https://github.com/hafizhsul' },
  { label: 'LinkedIn', handle: 'in/hafizhsulthan', href: 'https://linkedin.com/in/hafizhsulthan' },
  { label: 'WhatsApp', handle: '+62 822-3576-9474', href: 'https://wa.me/6282235769474' },
  { label: 'Email', handle: 'hafizhbachtiyar123@gmail.com', href: 'mailto:hafizhbachtiyar123@gmail.com' },
];

export const HERO_DISCIPLINES: DisciplineItem[] = [
  {
    index: '01',
    title: 'Full-Stack Web',
    targetSection: 'work',
    filterCategory: 'Full-stack',
  },
  {
    index: '02',
    title: 'Mobile Apps',
    targetSection: 'work',
    filterCategory: 'Mobile',
  },
  {
    index: '03',
    title: 'Frontend & Tools',
    targetSection: 'work',
    filterCategory: 'Frontend',
  },
  {
    index: '04',
    title: 'IT Support & IoT',
    targetSection: 'experience',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'rea-video-skill',
    title: 'ReaVideo Skills',
    client: 'Open Source Tool',
    year: '2026',
    category: 'Full-stack',
    sector: 'AI Developer Tools',
    role: 'Full-Stack Engineer',
    stack: ['React', 'TypeScript', 'Express', 'Gemini API'],
    image: '/assets/hafizh/rea-video-skill.webp',
    gallery: ['/assets/hafizh/rea-video-skill.webp', '/assets/hafizh/rea-video-skill-2.webp'],
    imageAlt: 'ReaVideo Skills web application showing short video upload dropzone and VIDEO.md shot-by-shot deconstructor',
    featuredSpan: 'wide',
    summary:
      'Turn rea-video shot-by-shot VIDEO.md analyses into installable AI agent skills (SKILL.md + ZIP packs) for automated Remotion and HyperFrames video generation workflows.',
    outcomeHeadline: 'Video-to-SKILL.md compiler · Live on Vercel',
    overview:
      'Recreating reference motion-graphics videos with coding agents requires structured shot timing, palette tokens, audio stem cues, and transition specs. ReaVideo Skills analyzes short clips via Gemini API and compiles layered VIDEO.md breakdowns into ready-to-install agent skill bundles.',
    architectureNote:
      'React + TypeScript SPA paired with Express and Vercel serverless handlers (/api/analyze-video, /api/try-skill) using @google/genai, deterministic VIDEO.md parsers, and pure-TS ZIP archive generation.',
    userFocusNote:
      'Four-stage workflow across Upload, VIDEO.md Deconstructor, Skill Builder, and Try Agent, complete with sample presets, stem timeline inspection, and one-click skill pack export.',
    highlights: [
      'Built shot-by-shot VIDEO.md decomposition and editing views covering production mix, color palette tokens, BPM/key audio stems, and captions.srt.',
      'Implemented a deterministic skill pack compiler outputting SKILL.md, layered markdown blueprints, and downloadable ZIP bundles for Antigravity, Claude Code, Codex, and Cursor.',
      'Deployed full-stack Express and Vercel serverless API routes (/api/analyze-video, /api/try-skill) backed by Gemini API.',
    ],
    metrics: [
      { label: 'Target Engines', value: 'Remotion · HyperFrames' },
      { label: 'Core Stack', value: 'React · TS · Gemini API' },
      { label: 'Deployment', value: 'Live on Vercel' },
    ],
    links: {
      live: 'https://rea-video-skill.vercel.app',
      source: 'https://github.com/hafizhsul/rea-video-skill',
    },
    projectInquiryScope: 'Web Application',
  },
  {
    id: 'netxora',
    title: 'Netxora',
    client: 'Personal Product',
    year: '2026',
    category: 'Full-stack',
    sector: 'IT Ops & IoT Telemetry',
    role: 'Full-Stack Engineer',
    stack: ['React', 'TypeScript', 'Express SSE'],
    image: '/assets/hafizh/netxora.webp',
    gallery: [
      '/assets/hafizh/netxora.webp',
      '/assets/hafizh/netxora-2.webp',
      '/assets/hafizh/netxora-3.webp',
    ],
    imageAlt:
      'Netxora field IT and industrial IoT telemetry dashboard showing live node latency chart, site status summary, and active incident rail',
    featuredSpan: 'wide',
    summary:
      'Field IT operations, network uptime, and industrial IoT telemetry console tracking 8 nodes across 3 remote sites with live Express SSE streaming, fault injection, and CSV/JSON exports.',
    outcomeHeadline: 'Express SSE stream · Live fault injection & ID/EN UI',
    overview:
      'Designed for field engineers and network operators monitoring remote site infrastructure (Advantech UNO IoT gateways, MikroTik core routers, PoE switches, field printers, and environmental sensors). Combines real-time telemetry charts, threshold alerting, and preventive maintenance workflows in a light high-visibility console.',
    architectureNote:
      'React 19 + TypeScript frontend paired with an Express Server-Sent Events backend (/api/health, /api/telemetry/stream) and deterministic telemetry simulator with automatic client fallback and unit tests (telemetrySimulator.test.ts).',
    userFocusNote:
      'Bilingual ID/EN switcher, slide-over Device Inspector Drawer with live fault injection (latency spike, disconnect, reboot, restore), filterable incident triage (acknowledge/notes/resolve), and CSV/JSON diagnostic export.',
    highlights: [
      'Built real-time multi-node latency and packet-loss telemetry streaming over Express SSE across 3 sites (Head Office, Segah Field Camp, IoT Pump Station) with 1x/2x/5x playback.',
      'Engineered slide-over Device Inspector Drawer supporting live sparklines and interactive fault injection to trigger and verify threshold alerts (>120ms ping, >5% packet loss).',
      'Implemented bilingual ID/EN UI, incident triage workflows (acknowledge, field notes, resolve), maintenance checklist calendar, and CSV/JSON fleet diagnostic exports.',
    ],
    metrics: [
      { label: 'Fleet Coverage', value: '8 Nodes · 3 Sites' },
      { label: 'Transport', value: 'Express SSE Stream' },
      { label: 'Core Stack', value: 'React · TS · Express' },
    ],
    links: {
      source: 'https://github.com/hafizhsul/netxora',
    },
    projectInquiryScope: 'Web Application',
  },
  {
    id: 'pa-logistik',
    title: 'PA Logistik',
    client: 'Personal Product',
    category: 'Full-stack',
    sector: 'Procurement & Field Logistics',
    year: '2026',
    role: 'Full-Stack Engineer',
    stack: ['React 19', 'TypeScript', 'Express', 'Tailwind CSS'],
    image: '/assets/hafizh/pa-logistik.webp',
    gallery: [
      '/assets/hafizh/pa-logistik.webp',
      '/assets/hafizh/pa-logistik-2.webp',
      '/assets/hafizh/pa-logistik-3.webp',
    ],
    imageAlt:
      'PA Logistik procurement and field logistics workspace showing KPI cards, procurement value trend chart, site budget allocation, and material request queue',
    featuredSpan: 'standard',
    summary:
      'Full-stack field material procurement and logistics tracking workspace with multi-role RBAC approval workflows, remote site budget tracking, SKU inventory restocking, and A4 purchase order printing.',
    outcomeHeadline: '3 RBAC Personas · 3 Camp & Depot Sites · Express API',
    overview:
      'Coordinating material requests across remote project camps, warehouse inventory, and project approvers requires strict role-based workflow gates, real-time site budget visibility, and an auditable trail from draft to delivery.',
    architectureNote:
      'React 19 + TypeScript + Tailwind CSS v4 frontend paired with an Express API enforcing role-scoped workflow transitions (Field Staff, Logistics Admin, Project Approver), ref-counted accessible drawers/modals, and print-ready A4 purchase orders.',
    userFocusNote:
      'Instant operational role switcher with custom operator sign-in, slide-over Request Detail and New Request drawers with live site budget checks, low-stock restock controls, and CSV-exportable immutable audit log.',
    highlights: [
      'Built a multi-role procurement pipeline (Draft, Pending Approval, Approved, In Transit, Delivered, Rejected) with role-enforced actions across 3 remote sites (Segah Site A, Segah Site B, Madiun Depot).',
      'Implemented interactive procurement value/volume trend charts, site allocation donut filtering, warehouse SKU inventory restocking, and A4 purchase order printing.',
      'Added accessible keyboard-trapped drawers/modals, skip navigation, and an immutable CSV-exportable audit trail.',
    ],
    metrics: [
      { label: 'Workflow Roles', value: '3 RBAC Personas' },
      { label: 'Site Budgets', value: '3 Camp & Depot Sites' },
      { label: 'Core Stack', value: 'React 19 · TS · Express' },
    ],
    links: {
      source: 'https://github.com/hafizhsul/dashboard-logistic',
    },
    projectInquiryScope: 'Web Application',
  },
  {
    id: 'saku',
    title: 'Saku',
    client: 'Personal Product',
    year: '2026',
    category: 'Mobile',
    sector: 'Personal Finance',
    role: 'Mobile Engineer & UI Designer',
    stack: ['React Native', 'Expo', 'TypeScript'],
    image: '/assets/hafizh/saku-live.webp',
    gallery: [
      '/assets/hafizh/saku-live.webp',
      '/assets/hafizh/saku-live-2.webp',
    ],
    imageAlt:
      'Saku Finansial landing showcase and interactive browser simulator with twin mobile preview screens',
    featuredSpan: 'wide',
    summary:
      'Offline-first personal finance tracker for recording Rupiah income & expenses, monthly budgets, and recurring bills, paired with an interactive browser simulator live on Vercel.',
    outcomeHeadline: 'Offline-first privacy · Live browser simulator on Vercel',
    overview:
      'Many personal budgeting apps overwhelm users with cloud sign-ups, ads, and cluttered financial charts. Saku was designed as a calm daily ledger built with React Native, Expo, and TypeScript, alongside a full React web companion & interactive phone simulator so visitors can test every screen directly in the browser.',
    architectureNote:
      'Local-first storage architecture on mobile (React Native / Expo) paired with a React + TypeScript web simulator persisted in localStorage and verified with unit tests (finance.test.ts).',
    userFocusNote:
      'Clean hierarchy across Beranda, Riwayat, Analisis, Profil, and Quick-Add flows designed for daily 10-second expense logging, testable immediately in the browser simulator.',
    highlights: [
      'Designed and built complete multi-screen budgeting flows: overview, history, analytics, budget allocation, and transaction detail views.',
      'Engineered automatic recurring income and expense scheduling directly on-device without requiring an external account.',
      'Shipped an interactive web companion and localStorage-persisted phone simulator live on Vercel so recruiters can test all 4 app screens without an emulator.',
    ],
    metrics: [
      { label: 'Architecture', value: '100% Offline-First' },
      { label: 'Core Stack', value: 'React Native · Expo' },
      { label: 'Interactive Demo', value: 'Live on Vercel' },
    ],
    links: {
      live: 'https://saku-live.vercel.app',
      source: 'https://github.com/hafizhsul/saku',
    },
    projectInquiryScope: 'Mobile App Development',
  },
  {
    id: 'router-watch',
    title: 'Router Watch',
    client: 'Open Source Tool',
    year: '2026',
    category: 'Frontend',
    sector: 'Developer Tools',
    role: 'Frontend Engineer',
    stack: ['JavaScript', 'Vite', 'API Directory'],
    image: '/assets/hafizh/router-watch.webp',
    gallery: ['/assets/hafizh/router-watch.webp', '/assets/hafizh/router-watch-2.webp'],
    imageAlt: 'Router Watch dark UI showing Free Credit For Every AI Gateway hero, Verified Pool chart, Credit Estimator, and Gateway Board',
    featuredSpan: 'standard',
    summary:
      'Directory and audit board tracking 80+ AI API gateways offering free signup credits, with a Verified Pool tracker, Credit Estimator, and live /v1/models catalog comparison.',
    outcomeHeadline: '80+ tracked AI gateways · Credit Estimator & Audit Table',
    overview:
      'Developers experimenting with LLMs frequently waste time checking which API routers offer real starter credits, login requirements, and supported models. Router Watch aggregates 80+ AI gateways into a dark, scannable audit board with verified credit pools.',
    architectureNote:
      'Zero-backend static web application built with Vite and JavaScript that normalizes gateway credit rules, audit statuses, and live /v1/models endpoints.',
    userFocusNote:
      'Interactive Credit Estimator, Verified Pool breakdown, keyboard-first search (/), Cards vs Audit Table view switch, and side-by-side gateway comparison.',
    highlights: [
      'Built an interactive hero dashboard featuring Top Verified routers, a Verified Pool chart, and a live Credit Estimator across model families.',
      'Designed the Gateway Board with Cards and Audit Table views, login-rule chips, model-family filters, and side-by-side gateway comparison.',
      'Integrated live /v1/models discovery and tracked 80+ AI gateways on a zero-backend static deployment on Vercel.',
    ],
    metrics: [
      { label: 'Tracked Gateways', value: '80+ AI Routers' },
      { label: 'Model Feed', value: 'Live /v1/models' },
      { label: 'Deployment', value: 'Live on Vercel' },
    ],
    links: {
      live: 'https://router-watch.vercel.app',
      source: 'https://github.com/hafizhsul/router-watch',
    },
    projectInquiryScope: 'Web Application',
  },
  {
    id: 'kinetik',
    title: 'Kinetik',
    client: 'Personal Product',
    year: '2026',
    category: 'Frontend',
    sector: 'WebGL & Spatial Audio',
    role: 'Frontend & Graphics Engineer',
    stack: ['React', 'Three.js', 'GLSL / Web Audio'],
    image: '/assets/hafizh/kinetik.webp',
    gallery: [
      '/assets/hafizh/kinetik.webp',
      '/assets/hafizh/kinetik-2.webp',
      '/assets/hafizh/kinetik-3.webp',
    ],
    imageAlt:
      'Kinetik interactive 3D WebGL Eclipse Horizon stage with glowing sapphire corona and spatial sound controls',
    featuredSpan: 'standard',
    summary:
      'Interactive 3D audio-reactive WebGL atelier built with custom GLSL vertex/fragment shaders, scroll-choreographed camera keyframes, and live 256-bin Web Audio FFT synthesis.',
    outcomeHeadline: 'Custom GLSL shaders · 3,396-node 3D particle globe',
    overview:
      'Crafted as a real-time WebGL sound and shader studio spanning 6 scroll-choreographed chapters. Visitors can start internal Web Audio synthesis, connect microphone or audio files, sculpt surface displacement and harmonic frequency, and orbit a 3,396-node particle sphere reacting live to 256 FFT bins.',
    architectureNote:
      'Built with React 19, TypeScript, and Three.js using custom GLSL shaders (HORIZON_HALO_FRAG, ECLIPSE_CORONA_FRAG, PARTICLE_GLOBE_FRAG, STARFIELD_FRAG), interpolated camera keyframes in choreography.ts, and KinetikAudioEngine FFT uniform binding.',
    userFocusNote:
      'Multi-modal interaction across TopBar chapters, BottomControlDock presets (Corona, Nebula, Flare, Lattice), Cinema mode, keyboard orbit/Escape controls, and live 256-bin spectrum monitoring.',
    highlights: [
      'Wrote custom GLSL vertex and fragment shaders for an additive-blended eclipse horizon, FBM turbulence sphere, orbital arcs, and 3,396-node harmonic landmass particle globe.',
      'Built KinetikAudioEngine supporting built-in soundscapes (Sub-Bass, Arpeggio, Drone), external mic/file streams, and 256-bin FFT extraction piped directly into GPU uniforms.',
      'Engineered 6-chapter scroll-interpolated camera choreography paired with TypeScript unit tests (spectrum.test.ts, choreography.test.ts).',
    ],
    metrics: [
      { label: 'Particle Mesh', value: '3,396 3D Nodes' },
      { label: 'Audio Analysis', value: '256 FFT Bins' },
      { label: 'Core Stack', value: 'Three.js · GLSL · TS' },
    ],
    links: {
      live: 'https://kinetik-theta-dusky.vercel.app',
      source: 'https://github.com/hafizhsul/kinetik',
    },
    projectInquiryScope: 'Web Application',
  },
  {
    id: 'solis-smoothies',
    title: 'Solis Smoothies',
    client: 'Personal Product',
    year: '2026',
    category: 'Frontend',
    sector: 'Brand & Storefront',
    role: 'Frontend Engineer',
    stack: ['JavaScript', 'CSS', 'Vite'],
    image: '/assets/hafizh/solis-smoothies.webp',
    gallery: [
      '/assets/hafizh/solis-smoothies.webp',
      '/assets/hafizh/solis-smoothies-2.webp',
      '/assets/hafizh/solis-smoothies-3.webp',
    ],
    imageAlt:
      'Solis Smoothies Wild Berry storefront stage showing Fraunces display typography and layered floating fruit bottle',
    featuredSpan: 'standard',
    summary:
      'Interactive cold-pressed fruit smoothie storefront featuring 5-layer flavor parallax, non-linear clip-path wipe transitions, and slide-over Shop, Cart, and Join drawers.',
    outcomeHeadline: '4 kinetic flavor scenes · Zero-framework motion engine',
    overview:
      'Built as a craft brand showcase and storefront for sun-pressed smoothies (Wild Berry, Orchard Kiwi, Honey Banana, and Ruby Strawberry). Every scene scales fluidly from a 1440x900 virtual stage while pairing editorial Fraunces display typography with responsive commerce drawers.',
    architectureNote:
      'Engineered in vanilla JavaScript and viewport-scaled CSS custom properties (--u, --fy, --n) using lookup-table clip-path inset wipes, sprite-sheet cropping, and TypeScript unit tests (blendyMath.test.ts) under Vite.',
    userFocusNote:
      'Choreographed navigation across flavor tabs, sliding underline indicator, keyboard controls (Arrow keys and Escape), pointer swipe gestures, and slide-over Shop/Cart/Join drawers.',
    highlights: [
      'Implemented 5 independent parallax depth layers across backdrop typography, shadow wells, bottles, floating fruit slices, and corner accents.',
      'Built a non-linear 16-point clip-path transition curve and canvas-measured display typography scaling across desktop and mobile viewports.',
      'Created interactive Shop (6-bottle pack / 12-bottle case pricing + nutrition specs), Cart quantity controls, and Join newsletter drawers.',
    ],
    metrics: [
      { label: 'Flavor Scenes', value: '4 Kinetic Slides' },
      { label: 'Core Stack', value: 'JS · CSS · Vite' },
      { label: 'Storefront UI', value: 'Shop · Cart · Join' },
    ],
    links: {
      source: 'https://github.com/hafizhsul/solis-smoothies',
    },
    projectInquiryScope: 'Web Application',
  },
  {
    id: 'intervalfit',
    title: 'IntervalFit',
    client: 'Personal Product',
    year: '2025',
    category: 'Mobile',
    sector: 'Fitness & Health',
    role: 'Flutter Developer',
    stack: ['Flutter', 'Dart'],
    image: '/assets/hafizh/intervalfit-2.webp',
    gallery: [
      '/assets/hafizh/intervalfit-1.webp',
      '/assets/hafizh/intervalfit-2.webp',
      '/assets/hafizh/intervalfit-3.webp',
      '/assets/hafizh/intervalfit-4.webp',
    ],
    floatingShowcase: {
      gradient: 'linear-gradient(125deg, #FFDCC7 0%, #FF935E 52%, #E84B18 100%)',
      splash: {
        title: 'Interval Fit',
        background: '#040507',
        imageSrc: '/assets/hafizh/intervalfit-splash.jpeg',
        imageAlt: 'IntervalFit app splash screen showing logo and tagline',
      },
      screens: [
        {
          src: '/assets/hafizh/intervalfit-1.webp',
          alt: 'IntervalFit home screen with workout session presets',
          topCapColor: '#FAF8F5',
        },
        {
          src: '/assets/hafizh/intervalfit-2.webp',
          alt: 'IntervalFit active circular 02:57 workout timer screen',
          topCapColor: '#FAF8F5',
        },
        {
          src: '/assets/hafizh/intervalfit-3.webp',
          alt: 'IntervalFit session overview bottom sheet before starting',
          topCapColor: '#8B8986',
        },
        {
          src: '/assets/hafizh/intervalfit-4.webp',
          alt: 'IntervalFit session complete summary modal',
          topCapColor: '#767471',
        },
      ],
    },
    imageAlt: 'IntervalFit Flutter app showcased across four real floating mobile screenshots',
    featuredSpan: 'standard',
    summary:
      'Quick-setup interval timer designed for high legibility mid-workout with automatic voice countdown cues, paired with an interactive browser simulator live on Vercel.',
    outcomeHeadline: 'Hands-free voice countdown · Live browser simulator on Vercel',
    overview:
      'During high-intensity workouts, glancing at tiny timer text or tapping screens with sweaty hands breaks rhythm. IntervalFit streamlines setup into seconds in Flutter and Dart, alongside an interactive React + TypeScript web companion & phone simulator so visitors can test the timer and voice cues directly in the browser.',
    architectureNote:
      'Built in Flutter and Dart with deterministic interval state transitions, paired with a React + TypeScript browser simulator using Web Speech / Web Audio countdown cues and localStorage persistence.',
    userFocusNote:
      'Oversized high-contrast countdown numerals readable from across a room, paired with minimal single-tap workout presets and live browser testing.',
    highlights: [
      'Created rapid work/rest interval configuration so users can start training in seconds without nested menus.',
      'Implemented automatic voice countdown announcements for eyes-free transitions between exercise rounds.',
      'Shipped an interactive web companion and browser phone simulator live on Vercel so visitors can test every phase, audio cue, and custom preset without installing the app.',
    ],
    metrics: [
      { label: 'Framework', value: 'Flutter · Dart' },
      { label: 'Interaction Mode', value: 'Hands-Free Voice' },
      { label: 'Interactive Demo', value: 'Live on Vercel' },
    ],
    links: {
      live: 'https://intervalfit-live-518x.vercel.app',
      source: 'https://github.com/hafizhsul/interval-fit',
    },
    projectInquiryScope: 'Mobile App Development',
  },
  {
    id: 'inka-eprocurement',
    title: 'INKA e-Procurement',
    client: 'PT Industri Kereta Api (Persero)',
    year: '2023',
    category: 'Full-stack',
    sector: 'Enterprise Procurement',
    role: 'Software Engineer Intern',
    stack: ['Laravel', 'Symfony', 'e-Procurement'],
    image: '/assets/hafizh/inka.webp',
    gallery: ['/assets/hafizh/inka.webp', '/assets/hafizh/inka-2.webp'],
    imageAlt: 'PT INKA online vendor e-Procurement web platform dashboard',
    featuredSpan: 'wide',
    summary:
      'Enterprise online vendor procurement platform supporting 50+ vendor accounts, feature enhancements, and end-to-end user access resolution at PT INKA (Persero).',
    outcomeHeadline: '50+ enterprise vendor accounts maintained in production',
    overview:
      'During my Software Engineering internship at PT Industri Kereta Api (Persero) in Madiun, I collaborated with the internal IT team to maintain and enhance the Symfony-based e-Procurement portal alongside developing a Laravel dashboard for INKA-CSIRT.',
    architectureNote:
      'Maintained production Symfony procurement modules while building structured Laravel administrative article workflows for INKA-CSIRT.',
    userFocusNote:
      'Diagnosed and resolved vendor authentication and role-access bottlenecks so external procurement partners could submit bids smoothly.',
    highlights: [
      'Enhanced and maintained production features on the INKA e-Procurement website built with Symfony.',
      'Supported 50+ vendor accounts directly, diagnosing and resolving real-world user access and onboarding issues.',
      'Developed the INKA-CSIRT website article management dashboard using Laravel in close collaboration with the IT team.',
    ],
    metrics: [
      { label: 'Vendor Accounts', value: '50+ Active' },
      { label: 'Frameworks', value: 'Symfony · Laravel' },
      { label: 'Organization', value: 'PT INKA (Persero)' },
    ],
    projectInquiryScope: 'Web Application',
  },
  {
    id: 'stuntzilla',
    title: 'StuntZilla',
    client: 'Bangkit Academy Capstone',
    year: '2024',
    category: 'Mobile',
    sector: 'Health Tech',
    role: 'Android Developer (Bangkit Cohort)',
    stack: ['Kotlin', 'Android'],
    image: '/assets/hafizh/stuntzilla-1.webp',
    gallery: [
      '/assets/hafizh/stuntzilla-1.webp',
      '/assets/hafizh/stuntzilla-2.webp',
      '/assets/hafizh/stuntzilla-3.webp',
    ],
    floatingShowcase: {
      gradient: 'linear-gradient(128deg, #E0F7FE 0%, #7DD3FC 48%, #0284C7 100%)',
      splash: {
        title: 'StuntZilla',
        background: '#1ABAE6',
        imageSrc: '/assets/hafizh/stuntzilla-splash.webp',
        imageAlt: 'StuntZilla app splash screen',
      },
      screens: [
        {
          src: '/assets/hafizh/stuntzilla-1.webp',
          alt: 'StuntZilla home screen showing daily child nutrition targets and schedule',
          topCapColor: '#FAFAFA',
        },
        {
          src: '/assets/hafizh/stuntzilla-2.webp',
          alt: 'StuntZilla feeding reminder bottom sheet modal',
          topCapColor: '#C5C5C5',
        },
        {
          src: '/assets/hafizh/stuntzilla-3.webp',
          alt: 'StuntZilla activity history log screen',
          topCapColor: '#FAFAFA',
        },
      ],
    },
    imageAlt: 'StuntZilla Android health app showcased across real floating mobile screenshots',
    featuredSpan: 'wide',
    summary:
      'Native Android application built with Kotlin during Bangkit Academy to assist parents and community health workers with early stunting symptom detection.',
    outcomeHeadline: 'Native Kotlin Android capstone · Bangkit Academy 2024',
    overview:
      'Built collaboratively as part of the intensive Bangkit Academy Mobile Development Cohort (MSIB Batch 6), StuntZilla focuses on making child growth screening accessible and easy to understand on everyday Android devices.',
    architectureNote:
      'Native Android architecture written in Kotlin with clean screen flows connecting child measurement inputs to clear screening guidance.',
    userFocusNote:
      'Approachable, step-by-step mobile guidance tailored for parents and healthcare volunteers to track early stunting indicators.',
    highlights: [
      'Developed core native Android screens and user flows in Kotlin during the 6-month Bangkit Academy bootcamp.',
      'Collaborated across mobile, cloud, and machine learning tracks to deliver an integrated health-screening workflow.',
      'Focused on clear visual hierarchy and straightforward data entry for non-technical everyday users.',
    ],
    metrics: [
      { label: 'Platform', value: 'Native Android' },
      { label: 'Language', value: 'Kotlin' },
      { label: 'Program', value: 'Bangkit Academy' },
    ],
    projectInquiryScope: 'Mobile App Development',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'Technical Support & Field Ops',
    subtitle: 'Hardware · Networks · End Users',
    summary:
      'Hands-on field experience supporting real operations, from field-office workstations and printers in remote construction sites to daily network troubleshooting and IoT device configuration.',
    capabilities: [
      'Hardware & software troubleshooting',
      'Application installation & system configuration',
      'Remote support & end-user access resolution',
      'Basic computer networking & field IT readiness',
    ],
    focusPrinciple: 'Fast diagnosis paired with structured documentation prevents repeat incidents.',
  },
  {
    index: '02',
    title: 'Programming Languages',
    subtitle: 'Web · Mobile · Embedded',
    summary:
      'Practical command across backend, frontend, mobile, and hardware-adjacent languages used to ship production software rather than resume buzzwords.',
    capabilities: [
      'PHP for enterprise Laravel & Symfony web platforms',
      'Kotlin & Dart for native Android and cross-platform Flutter apps',
      'TypeScript & JavaScript for React, Expo, and Vite products',
      'C++ for IoT hardware integration and device workflows',
    ],
    focusPrinciple: 'Choose readable, maintainable code that the next teammate can trust.',
  },
  {
    index: '03',
    title: 'Frameworks, Tools & Systems',
    subtitle: 'Full-Stack · IoT · Modern UI',
    summary:
      'End-to-end delivery across backend frameworks, modern responsive interfaces, mobile ecosystems, and industrial IoT monitoring dashboards.',
    capabilities: [
      'Laravel & Symfony for administrative & e-Procurement systems',
      'React, Vite, Tailwind CSS & Framer Motion for crisp web UIs',
      'Android, Flutter & React Native (Expo) for mobile delivery',
      'Advantech Monitoring tools for hardware-to-software IoT dashboards',
    ],
    focusPrinciple: 'Bridge engineering reliability with clean, intuitive interfaces people enjoy using.',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    period: 'Jul 2025 – Present',
    role: 'Fullstack Developer',
    company: 'Independent / Freelance',
    location: 'East Java, Indonesia · Remote',
    points: [
      'Design and build end-to-end web applications, mobile apps, and developer tools using React, TypeScript, Laravel, Flutter, and React Native (Expo).',
      'Shipped independent products including Saku (offline-first personal finance tracker), Router Watch (live AI API gateway directory), and IntervalFit (hands-free workout timer).',
      'Deliver responsive interfaces, clean system architecture, and reliable full-stack integrations tailored to real-world workflows.',
    ],
    tags: ['Full-Stack', 'Web & Mobile', 'TypeScript'],
  },
  {
    period: 'Dec 2024 – Jul 2025',
    role: 'IT & Logistics Staff',
    company: 'CV Pramita Adhipramana',
    location: 'Berau, East Kalimantan',
    points: [
      'Provided on-site IT support including troubleshooting field office computers, printers, and daily network issues.',
      'Handled procurement, recording, and distribution of materials for two PT. Marina Bara Lestari construction projects in Segah District, Berau Regency.',
      'Monitored equipment and material availability alongside field teams and management for timely logistics reporting.',
    ],
    tags: ['IT Support', 'Logistics', 'Team Coordination'],
  },
  {
    period: 'May – Sep 2024',
    role: 'Software Developer Team',
    company: 'Eforel InnoWorks',
    location: 'Remote',
    points: [
      'Integrated hardware and software systems for an IoT project, including building a monitoring dashboard using Advantech tools.',
      'Performed troubleshooting and device configuration to develop IoT-based solutions and optimize monitoring reliability.',
    ],
    tags: ['IoT', 'Advantech', 'Dashboard'],
  },
  {
    period: 'Feb – Jul 2024',
    role: 'Mobile Development Cohort',
    company: 'Bangkit Academy',
    location: 'Remote',
    points: [
      'Completed an intensive bootcamp focused on enhancing native Android development skills with Kotlin.',
      'Worked in a multidisciplinary team to build StuntZilla, a mobile app for detecting stunting symptoms.',
    ],
    tags: ['Android', 'Kotlin', 'Mobile'],
  },
  {
    period: 'Jun 2023 – Jan 2024',
    role: 'Freelance Fullstack Developer',
    company: 'Kominfo Ngawi',
    location: 'East Java, Indonesia',
    points: [
      'Developed the Simag website for Kominfo Ngawi using Laravel to streamline administrative task management.',
      'Built an e-Ticketing system for Kominfo Ngawi using Laravel to manage public events and user data.',
    ],
    tags: ['Laravel', 'PHP', 'Web'],
  },
  {
    period: 'Jun – Nov 2023',
    role: 'Software Engineer Intern',
    company: 'PT Industri Kereta Api (Persero)',
    location: 'Madiun, East Java',
    points: [
      'Developed the INKA-CSIRT website dashboard for article management using Laravel.',
      'Enhanced and maintained features on the INKA e-Procurement website using Symfony, supporting 50+ vendor accounts and resolving user access issues.',
    ],
    tags: ['Laravel', 'Symfony', 'e-Procurement'],
  },
];
