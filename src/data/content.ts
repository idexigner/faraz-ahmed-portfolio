/** Central content for Faraz Ahmed portfolio — CV + Projects screenshots */

export const profile = {
  name: 'Faraz Ahmed',
  firstName: 'Faraz',
  lastName: 'Ahmed',
  shortName: 'Faraz.A',
  role: 'Senior Software Engineer · Full Stack',
  tagline:
    'I design and ship production SaaS, marketplaces, finance systems, and AI tools with Node.js, Python, Laravel, React, and Vue.',
  email: 'qasim.faraz96@gmail.com',
  phone: '+92 323 2588758',
  location: 'Karachi, Pakistan',
  nationality: 'Pakistani',
  openTo: 'Open to senior / lead full-stack roles and product engineering contracts',
  cvUrl: '/Faraz-Ahmed-CV.pdf',
  linkedin: 'https://www.linkedin.com/',
  github: 'https://github.com/',
  bio: `Senior Software Engineer with 8+ years building scalable web products end-to-end — Node.js and Python services, Laravel backends, React/Vue frontends, and production ops. At Pegasync I lead delivery across AI content platforms, marketplaces, accounting SaaS, CRM tooling, and desktop workforce trackers. Previously I led full-stack teams at Sybrid (Lakson Group) and shipped client systems at Softmatic and Treehouse Consultancy.`,
  philosophy:
    'Clean architecture, measurable delivery, and interfaces that operators and customers actually enjoy using.',
};

export const metrics = [
  { value: '8+', label: 'Years Experience', sub: 'Production engineering' },
  { value: '16+', label: 'Shipped Products', sub: 'SaaS, commerce & ops' },
  { value: '4', label: 'Career Stages', sub: 'Engineer → Lead → Senior' },
  { value: '100%', label: 'Ownership', sub: 'Discovery to deploy' },
];

export const skillCategories = [
  {
    id: 'backend',
    title: 'Backend & APIs',
    skills: [
      'Node.js',
      'Python',
      'Laravel',
      'PHP',
      'Express / Nest-style APIs',
      'REST APIs',
      'CodeIgniter',
      'Livewire',
      'Queue & Jobs',
      'Webhooks',
      'Sanctum / JWT',
      'Microservices patterns',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    skills: [
      'React.js',
      'Vue.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Vite',
      'Blade',
      'Responsive UI',
      'SPA Architecture',
      'Admin Dashboards',
      'Design Systems',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Data',
    skills: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Eloquent / ORM',
      'Query Optimization',
      'Migrations & Schema Design',
      'Caching Strategies',
      'Reporting Queries',
      'Multi-tenant Data Models',
    ],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    skills: [
      'OpenAI APIs',
      'AI Content Pipelines',
      'Prompt Engineering',
      'Brand-Aware Generation',
      'TTS / Image Gen Hooks',
      'Fal & Studio AI Tools',
      'Master-Brief Workflows',
      'Credit / Token Accounting',
      'LLM Integration Patterns',
      'Python Agents & Scripts',
    ],
  },
  {
    id: 'product',
    title: 'Product Systems',
    skills: [
      'SaaS Billing',
      'Multi-tenant Admin',
      'eCommerce / Marketplaces',
      'CRM / HR',
      'Accounting & Ledgers',
      'Role & Permissions',
      'Subscriptions & Credits',
      'OTP / Auth Flows',
      'Support Consoles',
      'Desktop Trackers',
    ],
  },
  {
    id: 'cloud-ops',
    title: 'Cloud, Ops & Delivery',
    skills: [
      'Git / GitHub',
      'CI / CD',
      'Firebase',
      'Stripe / Payments',
      'Linux Servers',
      'Docker basics',
      'PyInstaller Packaging',
      'Queue Workers',
      'Logging & Monitoring',
      'Local → Production Deploys',
    ],
  },
];

export const heroSkills = [
  'Node.js',
  'Python',
  'Laravel',
  'React',
  'Vue.js',
  'MySQL',
  'PostgreSQL',
  'OpenAI',
  'Next.js',
  'Redis',
  'AI Tools',
  'CRM',
];

export const services = [
  {
    num: '01',
    title: 'SaaS Platforms',
    desc: 'Multi-tenant products with subscriptions, roles, billing, and admin panels built for real operators.',
  },
  {
    num: '02',
    title: 'Marketplaces & Commerce',
    desc: 'Seller/buyer flows, catalogs, checkout, OTP auth, and delivery dashboards that stay fast under load.',
  },
  {
    num: '03',
    title: 'Finance & Accounting',
    desc: 'Books, invoices, tenant billing, restaurant POS accounting, and reporting suites used in live malls and venues.',
  },
  {
    num: '04',
    title: 'AI Content Systems',
    desc: 'Brand-aware generation for blogs, ads, images, speech, and multi-format hubs driven by master briefs.',
  },
  {
    num: '05',
    title: 'CRM & Workforce Trackers',
    desc: 'Employee CRM with desktop activity trackers, screenshots, check-in/out, and admin-controlled policies.',
  },
  {
    num: '06',
    title: 'APIs & Integrations',
    desc: 'REST backends, Node/Python services, Firebase, payment gateways, marketing tools, and third-party webhooks.',
  },
];

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  short: string;
  long: string;
  highlights: string[];
  stack: string[];
  images: string[];
  link?: string;
  featured?: boolean;
  /** Manual sort key — lower numbers appear first. Change freely in content.ts */
  order: number;
  /** Set false to hide from Featured Projects without deleting the entry */
  visible: boolean;
};

const img = (slug: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/projects/${slug}/${String(i + 1).padStart(2, '0')}.png`);

export const projects: Project[] = [
  {
    id: 'smoify',
    title: 'Smoify AI',
    subtitle: 'AI Content SaaS with Brand-Aware Generation',
    category: 'AI / SaaS',
    period: 'Pegasync · Production',
    short:
      'Multi-tool AI writing platform: Content Hub, brand identity, templates, images, TTS, and credit-based subscriptions.',
    long:
      'Smoify is an AI content SaaS where marketers manage brand voice, open Content Hub with a master brief, pick formats (ads, blogs, emails), and generate on-brand copy while credits deduct from the active package. Admins control packages, OpenAI keys, and affiliates. I worked across Laravel backend packages/word balances, Content Hub generation flows, and Brand Identity so brands can be created, activated, and applied to every generation.',
    highlights: [
      'Content Hub master-brief → multi-format generation pipeline',
      'Brand Identity profiles (audience, tone, vocabulary) feeding generation',
      'Subscription / word-credit accounting with safe empty-package handling',
      'Admin tooling for AI providers, templates, and affiliate payouts',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'OpenAI APIs', 'jQuery'],
    images: img('smoify', 5),
    featured: true,
    order: 8,
    visible: true,
  },
  {
    id: 'kartless',
    title: 'Kartless',
    subtitle: 'Belize Marketplace & Multi-Role Commerce',
    category: 'eCommerce',
    period: 'Pegasync · Production',
    short:
      'Full marketplace for Belize shopping — admin, sellers, customers, delivery boys, OTP, and payment gateways.',
    long:
      'Kartless is a multi-vendor eCommerce platform serving Belize online retail. It includes a Vue storefront, Laravel admin for catalogs and orders, seller portals, and delivery-boy login. Auth supports email/phone with OTP and social login hooks; local demos required hardening around reCAPTCHA/HTTPS redirects so operators can always reach the admin. I worked on auth settings, admin dashboards, and storefront/admin asset routing for reliable local and production deploys.',
    highlights: [
      'Admin + customer + delivery-boy role surfaces',
      'OTP / login settings with recaptcha toggles for ops',
      'Vue SPA storefront with Laravel API/admin',
      'Payments and bank integrations for regional checkout',
    ],
    stack: ['Laravel', 'Vue.js', 'MySQL', 'Vite', 'OTP / SMS'],
    images: img('kartless', 3),
    featured: true,
    order: 7,
    visible: true,
  },
  {
    id: 'barbeehive',
    title: 'BarBeeHive',
    subtitle: 'Bar Staffing Marketplace (Employer · Employee · Admin)',
    category: 'Marketplace',
    period: 'Pegasync · Production',
    short:
      'Shift hiring platform for bars — employers post shifts, employees apply, admins oversee the hive.',
    long:
      'BarBeeHive connects venues and hospitality talent. The Laravel web app covers employer/employee registration, job posts, memberships, and an admin panel for users and jobs. Mobile-oriented APIs integrate with Firebase Auth for consumer flows; for admin demos we support password login without Firebase so operators can access the dashboard. Companion Next.js starter exists for modern admin UX experiments.',
    highlights: [
      'Role-based web login for admin, employer, and employee',
      'Job posting, renewals, and membership plans',
      'Firebase-backed APIs for mobile clients (bypassable for admin)',
      'Skills, locations, and profile media for talent matching',
    ],
    stack: ['Laravel', 'MySQL', 'Firebase', 'Next.js', 'Sanctum'],
    images: img('barbeehive', 5),
    featured: true,
    order: 6,
    visible: true,
  },
  {
    id: 'bizzly-finance',
    title: 'Bizzly Finance',
    subtitle: 'Multi-Business Accounting & Reporting SaaS',
    category: 'FinTech',
    period: 'Pegasync · Production',
    short:
      'Accounting SaaS with business context switching, books, reports, and role-based finance teams.',
    long:
      'Bizzly Finance is a Laravel accounting product for multi-business books: chart of accounts, reports, business switching, and fine-grained roles (owner, accounting admin, approver, viewer). Demo seeders ship realistic businesses and team logins. I worked on admin auth, business context middleware, and dashboard modules so finance teams can operate day-to-day ledgers and reporting from one panel.',
    highlights: [
      'Multi-business context with switcher',
      'Role matrix: owner, admin, approver, viewer',
      'Chart of accounts + reporting routes',
      'Seeded demo businesses for portfolio walkthroughs',
    ],
    stack: ['Laravel', 'MySQL', 'Blade', 'Vite', 'Permissions'],
    images: img('bizzly-finance', 5),
    featured: true,
    order: 4,
    visible: true,
  },
  {
    id: 'furvia',
    title: 'Furvia',
    subtitle: 'Services Marketplace for Customers & Providers',
    category: 'Marketplace',
    period: 'Pegasync · Production',
    short:
      'Admin-managed services marketplace with providers, customers, skills, withdrawals, and notifications.',
    long:
      'Furvia is a services marketplace: customers book providers, admins manage skills and payouts, and withdrawal requests flow through an admin review queue. Built on Laravel with role middleware for admin dashboards. Profiles cover providers and customers with notification centers and skill taxonomies.',
    highlights: [
      'Admin dashboard for skills, users, and withdrawals',
      'Customer + provider account models',
      'Notification center for ops events',
      'Secure admin auth with role gates',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Blade'],
    images: img('furvia', 4),
    featured: true,
    order: 5,
    visible: true,
  },
  {
    id: 'crm-uz',
    title: 'CRM + Desktop Tracker',
    subtitle: 'Employee CRM with Activity Desktop Agent',
    category: 'CRM / Workforce',
    period: 'Pegasync · Production',
    short:
      'Laravel CRM paired with a Python desktop tracker for screenshots, key/mouse activity, and check-in/out.',
    long:
      'CRM is an employee CRM with web admin surfaces for people, attendance, and policies. The companion Desktop Tracker (Python) logs into the Laravel API, monitors mouse/keyboard activity, captures screenshots on an admin-configured interval, syncs settings, and handles check-in/check-out. Admins control tracker behavior remotely; employees see live stats on the agent. This is the workforce visibility layer used alongside HR-style remote monitoring described in my CV.',
    highlights: [
      'Laravel API: tracker login, settings, activity log, screenshot upload',
      'Desktop agent: screenshots, idle timeout, real-time counters',
      'Admin-controlled policies synced to agents',
      'Check-in / check-out tied to CRM attendance',
    ],
    stack: ['Laravel', 'Python', 'Node.js', 'PyInstaller', 'MySQL', 'REST'],
    images: img('crm-uz', 6),
    featured: true,
    order: 2,
    visible: true,
  },
  {
    id: 'proaccountbook',
    title: 'Pro Account Book',
    subtitle: 'Tenant & Restaurant Accounting Systems',
    category: 'FinTech',
    period: 'Career · Production',
    short:
      'Accounting suites for malls (Saima, Jinnah Icon, Millennium) and restaurants (Mondo, The Reserve) — billing, inventory, expenses.',
    long:
      'Production accounting systems referenced in my CV: mall tenant billing with financial tracking/reporting, and restaurant accounting covering inventory, sales, and expenses in a unified dashboard. Screenshots show ledgers, invoices, and operational finance screens used by live businesses.',
    highlights: [
      'Mall tenant billing & reporting',
      'Restaurant inventory + sales + expense tracking',
      'Operator dashboards for daily finance ops',
      'Deployed for named commercial venues',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Reporting'],
    images: img('proaccountbook', 11),
    featured: true,
    order: 1,
    visible: true,
  },
  {
    id: 'texstudio',
    title: 'TexStudio',
    subtitle: 'Creative Studio / Fashion AI Tooling',
    category: 'AI / Studio',
    period: 'Pegasync · Production',
    short:
      'Creative studio platform with AI fashion tooling, prompts, and operator dashboards for generation workflows.',
    long:
      'TexStudio is a Laravel creative/studio product with AI-assisted fashion generation, prompt translation, and admin login for operators. It ties into Fal and related AI services for image workflows and exposes system ops health endpoints for queues — a practical AI ops surface for studio teams.',
    highlights: [
      'AI fashion / prompt pipelines',
      'Operator admin with secure local HTTP auth',
      'Queue health / system artisan ops hooks',
      'Rich UI for studio asset workflows',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'AI APIs', 'Node.js'],
    images: img('texstudio', 10),
    order: 3,
    visible: true,
  },
  {
    id: 'lostnfound',
    title: 'Lost & Found',
    subtitle: 'Item Recovery & Case Management',
    category: 'Ops Platform',
    period: 'Pegasync · Production',
    short:
      'Lost-and-found case system for logging, tracking, and resolving recovered items with an admin console.',
    long:
      'LostnFound helps organizations capture lost-item reports, match recoveries, and manage cases from an admin panel. Built as a Laravel app with authentication and operational dashboards suitable for venues and campuses.',
    highlights: [
      'Case logging and status workflows',
      'Admin authentication and dashboards',
      'Operational lists for recoveries',
      'Local/demo ready with reset credentials',
    ],
    stack: ['Laravel', 'PHP', 'MySQL'],
    images: img('lostnfound', 7),
    order: 9,
    visible: true,
  },
  {
    id: 'mams',
    title: 'MAMS',
    subtitle: 'Membership / Association Management',
    category: 'Ops Platform',
    period: 'Pegasync · Production',
    short:
      'Membership administration with Filament/Laravel admin and legacy CI surfaces for associations.',
    long:
      'MAMS covers membership administration — modern Laravel Filament admin for day-to-day ops, with a legacy CodeIgniter footprint in places. Screenshots show member tables, filters, and admin chrome used by association staff.',
    highlights: [
      'Filament admin for memberships',
      'Member lists, filters, and detail views',
      'Legacy CI coexistence where needed',
      'Role-gated admin access',
    ],
    stack: ['Laravel', 'Filament', 'CodeIgniter', 'MySQL'],
    images: img('mams', 7),
    order: 10,
    visible: true,
  },
  {
    id: 'hoaexp',
    title: 'HOA Exp',
    subtitle: 'HOA Community Experience Platform',
    category: 'PropTech',
    period: 'Pegasync · Production',
    short:
      'Homeowners-association experience product for community ops, notices, and resident-facing workflows.',
    long:
      'HOA Exp is a property/community platform (live at hoaexp.com) for association communication and operations. The monorepo spans frontend and API surfaces; screenshots capture admin and resident-facing flows used in demos and production.',
    highlights: [
      'Community / HOA operational flows',
      'Resident and admin experiences',
      'Live production presence',
      'API + frontend monorepo structure',
    ],
    stack: ['Laravel', 'React/Vue', 'Node.js', 'APIs'],
    images: img('hoaexp', 6),
    link: 'https://hoaexp.com',
    order: 11,
    visible: true,
  },
  {
    id: 'klaviyo',
    title: 'Klaviyo Ops Dashboard',
    subtitle: 'Marketing Automation Internal Tools',
    category: 'MarTech',
    period: 'Pegasync · Production',
    short:
      'Internal Klaviyo-related dashboard for campaign/ops visibility without heavy login friction for demos.',
    long:
      'Internal tooling around Klaviyo-style marketing automation — dashboards for campaign and list operations used by marketing ops. Screenshots document the UI language and data tables used day to day.',
    highlights: [
      'Ops dashboard for marketing automation',
      'Campaign / list oriented UI',
      'Fast local demo access patterns',
      'Data-dense admin tables',
    ],
    stack: ['Laravel', 'PHP', 'MySQL', 'Node.js'],
    images: img('klaviyo', 8),
    order: 12,
    visible: true,
  },
  {
    id: 'vanguard-publishing',
    title: 'Vanguard Publishing',
    subtitle: 'Publishing / Content Platform',
    category: 'Media',
    period: 'Pegasync · Production',
    short:
      'Publishing product with API + Vite frontend for content operations and reader/admin experiences.',
    long:
      'Vanguard combines a Laravel API and modern Vite frontend for publishing workflows. Local demos wire the FE to the API for authenticated content operations — screenshots show the polished publishing UI.',
    highlights: [
      'API + SPA architecture',
      'Auth-ready content operations',
      'Modern Vite frontend',
      'Portfolio-ready demo wiring',
    ],
    stack: ['Laravel', 'Vite', 'React/TS', 'Node.js', 'MySQL'],
    images: img('vanguard-publishing', 3),
    order: 13,
    visible: true,
  },
  {
    id: 'comment-proof',
    title: 'Comment Proof',
    subtitle: 'Social Proof & Comment Automation',
    category: 'Growth Tools',
    period: 'Pegasync · Production',
    short:
      'Tooling around comment/social proof workflows for marketers validating engagement at scale.',
    long:
      'Comment Proof supports marketing teams working with comment and social-proof workflows — dashboards and queues for reviewing, proving, or routing engagement. Screenshots capture the operational UI.',
    highlights: [
      'Engagement / comment ops UI',
      'Review and routing workflows',
      'Admin-friendly data tables',
      'Growth-marketing oriented product',
    ],
    stack: ['Laravel', 'PHP', 'MySQL'],
    images: img('comment-proof', 8),
    order: 14,
    visible: true,
  },
  {
    id: 'support-hub',
    title: 'Support Hub',
    subtitle: 'Customer Support Console',
    category: 'Support',
    period: 'Pegasync · Production',
    short:
      'Support console for tickets, agent views, and customer communication in one operational hub.',
    long:
      'Support Hub centralizes ticket handling and agent workflows. Screenshots show inbox-style layouts and detail panes designed for support teams resolving customer issues quickly.',
    highlights: [
      'Ticket / inbox style agent UI',
      'Customer communication surfaces',
      'Ops-focused navigation',
      'Role-aware support staff access',
    ],
    stack: ['Laravel', 'PHP', 'MySQL'],
    images: img('support-hub', 5),
    order: 15,
    visible: true,
  },
  {
    id: 'iqcall',
    title: 'IQ Call',
    subtitle: 'Calling / Communications Ops',
    category: 'Comms',
    period: 'Pegasync · Production',
    short:
      'Call-ops product UI for managing dialing workflows, agents, and communication logs.',
    long:
      'IQ Call focuses on call-center style operations — agent screens, call lists, and logging. Screenshots document the dense operational UI used by calling teams.',
    highlights: [
      'Agent calling workspaces',
      'Call list / log oriented UI',
      'Ops dashboards for supervisors',
      'Production-ready visual language',
    ],
    stack: ['Laravel', 'PHP', 'JavaScript', 'Node.js'],
    images: img('iqcall', 7),
    order: 16,
    visible: true,
  },
];

/** Visible projects sorted by `order` — change `order` / set `visible: false` in the array above */
export const getVisibleProjects = () =>
  [...projects].filter((p) => p.visible).sort((a, b) => a.order - b.order);

export const experiences = [
  {
    role: 'Senior Software Engineer',
    company: 'Pegasync',
    location: 'Karachi, Pakistan',
    period: 'Apr 2025 – Present',
    current: true,
    description: [
      'Leading end-to-end development of scalable web applications with Node.js, Python, Laravel, React.js, Vue.js, and modern JS frameworks.',
      'Building high-performance React/Vue frontends with reusable components and Node/Python/Laravel-powered backends.',
      'Architecting REST APIs and services focused on performance, scalability, and clean architecture.',
      'Partnering with product and design for production-ready, user-centric releases; mentoring juniors and driving CI/CD quality.',
    ],
    skills: ['Node.js', 'Python', 'Laravel', 'React', 'Vue', 'MySQL', 'CI/CD'],
  },
  {
    role: 'Lead Software Engineer / Full Stack Team Lead',
    company: 'Sybrid (Lakson Group)',
    location: 'Karachi, Pakistan',
    period: 'Nov 2022 – Mar 2025',
    description: [
      'Led development and maintenance of scalable apps using Laravel, Node.js, Vue.js, React.js, and Livewire.',
      'Troubleshot, debugged, and optimized code for performance-driven solutions.',
      'Guided the team on best practices, Git workflows, and database design.',
      'Collaborated across departments with strong communication and problem-solving.',
    ],
    skills: ['Laravel', 'Node.js', 'Vue.js', 'React', 'Livewire', 'Leadership'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Softmatic Solution',
    location: 'Karachi, Pakistan',
    period: 'Apr 2020 – Nov 2022',
    description: [
      'Built and supported applications with Laravel, WordPress, and React.js.',
      'Customized WordPress themes/plugins; led features and bug fixes for seamless UX.',
      'Implemented AJAX with JavaScript/jQuery; delivered responsive UI/UX layouts.',
    ],
    skills: ['Laravel', 'WordPress', 'React', 'jQuery', 'UI/UX'],
  },
  {
    role: 'Software Engineer',
    company: 'Treehouse Consultancy (Exatex)',
    location: 'Karachi, Pakistan',
    period: 'Dec 2018 – Mar 2020',
    description: [
      'SharePoint development with PnP JavaScript libraries.',
      'Planned, designed, and deployed scalable Microsoft SharePoint environments.',
      'Built SharePoint workflows for process automation and efficiency.',
    ],
    skills: ['SharePoint', 'JavaScript', 'PnP', 'Workflows'],
  },
];

export const education = [
  {
    degree: 'BS Computer Science',
    institution: 'Sir Syed University of Engineering & Technology',
    period: '2015 – 2019',
    location: 'Karachi, Pakistan',
  },
  {
    degree: 'Higher Secondary Certificate',
    institution: 'Dehli Govt. College',
    period: '2012 – 2014',
    location: 'Karachi, Pakistan',
  },
  {
    degree: 'Secondary School Certificate',
    institution: 'Metropolitan Foundation School',
    period: '2010 – 2012',
    location: 'Karachi, Pakistan',
  },
];

export const cvHighlights = [
  'Accounting systems live at Saima, Jinnah Icon Mall, Millennium Mall — tenant billing & reporting',
  'Restaurant accounting for Mondo, The Reserve — inventory, sales, expenses',
  'Dynamic form builder for no-code forms, fields, and workflows',
  'AI content generation for blogs, captions, images, video, and audio',
  'Influencer cashback platform for Instagram & LinkedIn rewards',
  'HR system for remote tracking, attendance, and performance',
  'Master-form AI workflows from a single input across integrations',
  'Colgate merchandising backend used in large-scale production',
];
