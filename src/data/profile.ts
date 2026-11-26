/**
 * Single source of truth for all portfolio content.
 * Update this file to change anything on the site — no component edits needed.
 */

export const profile = {
  name: 'Jeyadevan Sankaralingam',
  shortName: 'Jeyadevan',
  initials: 'JS',
  title: 'Principal Software Engineer',
  tagline: 'Frontend Architect',
  location: 'Bangalore, India',
  email: 'dave7jay@gmail.com',
  // Shown on the site only when showPhone is true (keeps it out of public scrapers by default).
  phone: '+91 8095226410',
  showPhone: false,
  // TODO: replace with your real profile URLs.
  linkedin: 'https://www.linkedin.com/in/your-linkedin-id',
  github: 'https://github.com/your-github-id',
  // Drop your résumé PDF at public/resume.pdf
  resumeUrl: '/resume.pdf',
  availability: 'Open to architecture consulting & senior leadership roles',
  languages: ['English', 'Tamil', 'Kannada', 'Hindi'],
  education: {
    degree: 'B.E. Computer Science and Engineering',
    school: 'Anna University',
    period: '2004 – 2008',
  },
  headline: {
    lead: 'I design frontend systems',
    emphasis: 'that scale with the teams',
    tail: 'who build them.',
  },
  intro:
    'Principal Software Engineer with 15+ years shipping enterprise web and mobile platforms. I architect micro-frontends, design systems, and state strategies that let many teams deliver independently, without trading away performance, accessibility, or quality.',
  summary: [
    'For fifteen years at Tavant Technologies I was the person teams came to when the frontend had to grow: more features, more engineers, more data, same reliability. As UI Architect, I defined module boundaries, shared component strategies, and the engineering standards that held it all together across multiple product teams.',
    'Today I’m a Principal Software Engineer at Aeries Technology, building an investor and shareholder management platform for Equiniti with React, TypeScript, React Query, Zustand and a .NET / Azure backend.',
    'I care about the unglamorous things that make software last: clear boundaries, predictable state, measured performance, real accessibility, and engineers who understand the why behind the code.',
  ],
};

export const stats = [
  { value: 15, suffix: '+', label: 'Years building for the web', detail: 'Enterprise web & mobile since 2010' },
  { value: 30, prefix: '~', suffix: '%', label: 'Core Web Vitals gain', detail: 'Via code-splitting & profiling' },
  { value: 5, suffix: '+', label: 'Teams on my design system', detail: 'Shared components, less duplication' },
  { value: 10, suffix: '+', label: 'Engineers mentored', detail: 'Plus fresher training programs' },
];

export type CaseStudy = {
  id: string;
  index: string;
  client: string;
  title: string;
  kind: string;
  role: string;
  period?: string;
  summary: string;
  challenge: string;
  architecture: string[];
  outcomes: string[];
  stack: string[];
  diagram: 'mobile' | 'mfe' | 'platform';
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'freedom-mortgage',
    index: '01',
    client: 'Freedom Mortgage',
    title: 'Fintech mobile app for loans & payments',
    kind: 'React Native · Mobile',
    role: 'Lead Frontend Engineer',
    summary:
      'A production-grade mobile application that lets customers manage loans, payments and financial data, built on a secure, modular architecture.',
    challenge:
      'Financial data has to be correct, fresh and fast on unreliable mobile networks, and the codebase had to let features evolve independently without destabilising the core app.',
    architecture: [
      'Modular React Native architecture in TypeScript with isolated feature modules',
      'Clear split: React Query for server state, Zustand for client state',
      'Optimised data-fetching layer with caching, retries and background sync',
      'API contracts and data-flow strategies co-designed with backend teams for financial transactions',
    ],
    outcomes: [
      'Fewer redundant network calls and more efficient APIs',
      'Fewer re-renders through memoisation, component isolation and fine-grained state subscriptions',
      'Performance monitoring and profiling practices to catch render bottlenecks and memory leaks',
      'End-to-end frontend ownership: architecture, code-quality enforcement, sprint planning and estimation',
    ],
    stack: ['React Native', 'TypeScript', 'React Query', 'Zustand', 'Modular Architecture'],
    diagram: 'mobile',
  },
  {
    id: 'eventbrite',
    index: '02',
    client: 'Eventbrite',
    title: 'Reporting platform on micro-frontends',
    kind: 'Web · Analytics',
    role: 'UI Architect',
    summary:
      'A scalable reporting platform for event- and organisation-level analytics inside a global ticketing ecosystem.',
    challenge:
      'Several teams needed to ship reporting features in parallel, with consistent UI and fast dashboards, across complex data-visualisation scenarios.',
    architecture: [
      'Micro-frontend architecture with independent deployments per domain',
      'Reusable UI component library built with Storybook and TypeScript',
      'Dynamic, responsive reporting dashboards for complex data visualisation',
      'Code-splitting, lazy loading and lean state management with Context API',
    ],
    outcomes: [
      'Teams deploy independently, so delivery scales with headcount',
      'Consistent UI across teams through a shared, documented component library',
      'Features delivered incrementally in Agile sprints with close stakeholder alignment',
      'Architecture aligned with enterprise UI standards and best practices',
    ],
    stack: ['React 18+', 'TypeScript', 'Storybook', 'Micro-frontends', 'Context API', 'Responsive Design'],
    diagram: 'mfe',
  },
  {
    id: 'equiniti',
    index: '03',
    client: 'Equiniti',
    title: 'Investor & shareholder management platform',
    kind: 'Web · Enterprise',
    role: 'Principal Software Engineer · Aeries Technology',
    period: '2026 – Present',
    summary:
      'An enterprise application that gives visibility into client profiles, stock investments and investment holdings.',
    challenge:
      'Investor and shareholder data is dense, high-stakes and spread across backend services, so the UI has to stay clear, correct and maintainable as workflows grow.',
    architecture: [
      'User-facing investor & shareholder workflows in React and TypeScript',
      'React Query for server state and data fetching; Zustand for client state',
      'Frontend integration with .NET / C# backend services',
      'Delivered in a Microsoft Azure cloud environment',
    ],
    outcomes: [
      'Maintainable, strongly typed feature modules',
      'Predictable data flow between UI and backend services',
      'Ongoing work: enhancing workflows for investor and holdings information',
    ],
    stack: ['React', 'TypeScript', 'React Query', 'Zustand', '.NET', 'C#', 'Azure'],
    diagram: 'platform',
  },
];

export type Role = {
  company: string;
  role: string;
  period: string;
  start: number;
  end: number | 'now';
  client?: string;
  summary: string;
  highlights: string[];
};

export const experience: Role[] = [
  {
    company: 'Aeries Technology',
    role: 'Principal Software Engineer',
    period: '2026 — Present',
    start: 2026,
    end: 'now',
    client: 'Equiniti India',
    summary:
      'Building an enterprise investor and shareholder management platform: client profiles, stock investments and holdings.',
    highlights: [
      'Develop and enhance user-facing workflows for investor and shareholder information',
      'React Query for server state, Zustand for client state, all in strict TypeScript',
      'Integrate frontend experiences with .NET / C# services on Microsoft Azure',
    ],
  },
  {
    company: 'Tavant Technologies',
    role: 'UI Architect',
    period: '2011 — 2026',
    start: 2011,
    end: 2026,
    summary:
      'Fifteen years leading frontend architecture, engineering standards and technical design across enterprise product teams.',
    highlights: [
      'Architected scalable React, Angular and micro-frontend systems so multiple teams could deliver independently',
      'Defined module boundaries, shared component strategies and architecture standards across product teams',
      'Built design-system components adopted by 5+ teams, cutting duplicate UI work',
      'Improved Core Web Vitals and rendering performance by ~30% through code-splitting and profiling',
      'Established quality gates: automated testing, linting, code-review standards and CI/CD',
      'Designed state-management strategies for complex workflows and large datasets',
      'Ran WCAG 2.1 and ARIA accessibility audits and usability reviews',
      'Mentored 10+ engineers and trained freshers in frontend fundamentals and architectural thinking',
    ],
  },
  {
    company: 'Lister Technologies',
    role: 'Web Developer',
    period: '2010 — 2011',
    start: 2010,
    end: 2011,
    summary: 'Where it started: shipping frontend features for a global language-learning product.',
    highlights: [
      'Contributed to the Rosetta Stone CMS learning system on Adobe Experience Manager (AEM / CQ5)',
      'Built and maintained frontend features in HTML, CSS and JavaScript',
      'Fixed production bugs and supported live applications with cross-functional teams',
    ],
  },
];

export type SkillLayer = {
  id: string;
  layer: string;
  label: string;
  description: string;
  items: string[];
};

/** Skills presented as a layered architecture stack: top = closest to the user. */
export const skillLayers: SkillLayer[] = [
  {
    id: 'interface',
    layer: 'L1',
    label: 'Interface',
    description: 'Frameworks & languages',
    items: ['React', 'Angular', 'Next.js', 'React Native', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    id: 'state',
    layer: 'L2',
    label: 'State & Data',
    description: 'Predictable data flow',
    items: ['React Query', 'Zustand', 'Redux', 'Jotai', 'Context API', 'Reactive Programming', 'Event-Driven Architecture', 'Large State Handling'],
  },
  {
    id: 'architecture',
    layer: 'L3',
    label: 'Architecture',
    description: 'Systems that scale with teams',
    items: ['Micro-frontends', 'Design Systems', 'Component Libraries', 'SSR', 'Frontend System Design', 'API Design', 'Module Boundaries'],
  },
  {
    id: 'performance',
    layer: 'L4',
    label: 'Performance',
    description: 'Measured, not guessed',
    items: ['Core Web Vitals', 'Code Splitting', 'Lazy Loading', 'Bundle Optimisation', 'Virtualisation', 'Rendering Optimisation', 'Memory Management'],
  },
  {
    id: 'quality',
    layer: 'L5',
    label: 'Quality & Access',
    description: 'Zero-regression culture',
    items: ['Jest', 'Testing Library', 'Cypress', 'ESLint', 'WCAG 2.1', 'ARIA', 'Semantic HTML'],
  },
  {
    id: 'platform',
    layer: 'L6',
    label: 'Platform & Delivery',
    description: 'Build, ship, observe',
    items: ['Vite', 'Webpack', 'Babel', 'Storybook', 'Git', 'Jenkins', 'CI/CD', 'AWS S3 & CloudFront', 'Azure'],
  },
  {
    id: 'backend',
    layer: 'L7',
    label: 'Backend & Tools',
    description: 'Full-stack fluency',
    items: ['Node.js', 'Express.js', 'MongoDB', '.NET', 'C#', 'Figma', 'Adobe XD', 'Cursor', 'GitHub Copilot'],
  },
];

export const principles = [
  {
    id: 'boundaries',
    title: 'Boundaries before features',
    body: 'Good architecture is mostly deciding what doesn’t talk to what. I define module boundaries and ownership up front so teams can move fast without stepping on each other.',
    proof: 'Micro-frontends at Eventbrite & Tavant',
  },
  {
    id: 'performance',
    title: 'Performance is a feature',
    body: 'I profile before I optimise. Code-splitting, render isolation and lean state subscriptions are built in from the start, not bolted on later.',
    proof: '~30% Core Web Vitals improvement',
  },
  {
    id: 'quality',
    title: 'Zero-regression by default',
    body: 'Quality gates belong in the pipeline, not in someone’s memory. Testing standards, linting and review discipline make every release boring, which is how releases should be.',
    proof: 'CI/CD quality gates · Jest · Testing Library',
  },
  {
    id: 'access',
    title: 'Accessible means usable',
    body: 'Semantic HTML first, ARIA where it earns its place, and audits against WCAG 2.1. If someone can’t use it, it isn’t finished.',
    proof: 'WCAG 2.1 & ARIA audits',
  },
  {
    id: 'people',
    title: 'Teach the why',
    body: 'Architecture only survives if the team understands it. I invest in design reviews, workshops and mentoring so good decisions outlive any one person.',
    proof: '10+ engineers mentored · fresher trainer',
  },
  {
    id: 'ai',
    title: 'Leverage, not shortcuts',
    body: 'I use AI-assisted tooling like Cursor and Copilot to speed up delivery, but humans keep the design judgment and the review discipline.',
    proof: 'AI-assisted engineering',
  },
];

export const leadership = [
  'Defined frontend architectural standards and best practices across multiple enterprise applications',
  'Led architecture reviews and technical decision-making for large-scale modernisation initiatives',
  'Partnered with backend architects on API design and distributed system interactions',
  'Turned business requirements into clear UI specifications, technical designs and rapid prototypes',
  'Took part in pre-discovery and requirement-analysis phases with stakeholders',
  'Owned production support: debugging critical UI incidents and keeping systems stable',
];

export const navItems = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'principles', label: 'Approach' },
  { id: 'contact', label: 'Contact' },
];
