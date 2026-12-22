import type {
  BudgetOption,
  ClientCommitmentItem,
  ClientType,
  PortfolioProject,
  ProcessStep,
  ServiceItem,
  ServiceOption,
} from '../types';

export const COMPANY_INFO = {
  name: 'KraveNet',
  tagline: 'Innovate. Develop. Transform.',
  description:
    'KraveNet is a technology and software development company that provides modern digital solutions for individuals, startups and businesses.',
  email: 'kravenet.official@gmail.com',
  mailtoLink: 'mailto:kravenet.official@gmail.com?subject=Project%20Enquiry%20-%20KraveNet',
  whatsappDisplay: '+91 7826092764',
  telLink: 'tel:+917826092764',
  whatsappLink: 'https://wa.me/917826092764',
  location: 'India · Remote & Global Delivery',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-pages',
    title: 'Web Pages',
    enquiryValue: 'Web Pages',
    shortTagline: 'High-converting, responsive websites tailored for growth.',
    description:
      'Modern business websites, personal portfolios, and conversion-focused landing pages built for speed, SEO, and seamless responsiveness across all screens.',
    detailedOverview:
      'Your website is your digital headquarters. We engineer pixel-sharp, fast-loading web experiences using modern frontend architectures, fluid animations, and clean semantic markup that turns visitors into loyal customers.',
    image: '/images/services/web-pages.jpg',
    imageAlt: 'Responsive business websites and landing pages on dark glass screens',
    icon: 'globe',
    features: [
      'Business websites',
      'Portfolio websites',
      'Landing pages',
      'Responsive websites',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'SEO Optimization'],
    idealFor: 'Startups, creators, local businesses & growing brands',
    estimatedTimeline: '1 – 3 Weeks',
    buildSteps: [
      {
        step: '01',
        title: 'Wireframe & Brand Layout',
        description: 'Structure page sections, conversion goals, and responsive mobile-first grids.',
      },
      {
        step: '02',
        title: 'Interactive UI & Motion',
        description: 'Craft clean glassmorphic components, typography, and smooth Framer Motion reveals.',
      },
      {
        step: '03',
        title: 'Forms, SEO & Speed Tuning',
        description: 'Add validated contact/lead forms, semantic meta tags, and asset optimization.',
      },
      {
        step: '04',
        title: 'Cross-Device QA & Launch',
        description: 'Test on mobile/desktop viewports and deploy to fast edge hosting like Vercel.',
      },
    ],
    toolStack: [
      { name: 'React + TypeScript', role: 'Frontend Core', purpose: 'Modular, bug-resistant components with instant page transitions.' },
      { name: 'Tailwind CSS', role: 'Design System', purpose: 'Pixel-sharp responsive layouts across phones, tablets, and desktops.' },
      { name: 'Framer Motion', role: 'Animation Engine', purpose: 'Smooth scroll reveals and micro-interactions respecting accessibility.' },
      { name: 'Vercel Edge', role: 'Hosting & CDN', purpose: 'Global HTTPS delivery with sub-second page load speeds.' },
    ],
    accentGradient: 'from-violet-500 to-blue-500',
  },
  {
    id: 'software-solutions',
    title: 'Software Solutions',
    enquiryValue: 'Software Solution',
    shortTagline: 'Custom applications & automation engineered around your workflow.',
    description:
      'Tailored business software, internal management systems, workflow automation, and full-stack custom web applications designed for reliability and scale.',
    detailedOverview:
      'Off-the-shelf tools rarely fit unique business processes. KraveNet designs bespoke software platforms, role-based dashboards, and automated backends that eliminate manual bottlenecks and centralize your operations.',
    image: '/images/services/software-solutions.jpg',
    imageAlt: 'Custom business software architecture and management dashboards',
    icon: 'cpu',
    features: [
      'Custom business software',
      'Management systems',
      'Automation solutions',
      'Custom web applications',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'REST APIs'],
    idealFor: 'Operations teams, growing enterprises & SaaS founders',
    estimatedTimeline: '3 – 8 Weeks',
    buildSteps: [
      {
        step: '01',
        title: 'Workflow & Data Modeling',
        description: 'Map user roles, permissions, and relational PostgreSQL tables for your operations.',
      },
      {
        step: '02',
        title: 'Secure FastAPI Backend',
        description: 'Build validated REST endpoints, business rules, and automated background tasks.',
      },
      {
        step: '03',
        title: 'Role-Based Admin & Dashboards',
        description: 'Create clean React dashboards for staff, managers, and real-time analytics.',
      },
      {
        step: '04',
        title: 'Security Audit & Cloud Deploy',
        description: 'Verify authentication, Row Level Security (RLS), and deploy with monitoring.',
      },
    ],
    toolStack: [
      { name: 'Python & FastAPI', role: 'Backend API', purpose: 'High-speed async REST APIs with automatic Pydantic validation.' },
      { name: 'React & TypeScript', role: 'Web Portal UI', purpose: 'Fast, typed dashboards with search, filters, and data tables.' },
      { name: 'Supabase PostgreSQL', role: 'Database & Auth', purpose: 'Reliable relational storage with Row Level Security and JWT auth.' },
      { name: 'Render + Vercel', role: 'Cloud Hosting', purpose: 'Separated scalable hosting for API and frontend.' },
    ],
    accentGradient: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'billing-software',
    title: 'Billing Software',
    enquiryValue: 'Billing Software',
    shortTagline: 'Fast invoicing, sales tracking, and actionable business reports.',
    description:
      'Smart invoice generation, billing management, real-time sales tracking, and insightful financial reports built to simplify daily business accounting.',
    detailedOverview:
      'Streamline every transaction with intuitive billing software crafted for speed and accuracy. Generate clean invoices in seconds, monitor overdue payments, track GST-ready sales metrics, and export structured reports.',
    image: '/images/services/billing-software.jpg',
    imageAlt: 'Smart digital invoice and sales analytics billing dashboard',
    icon: 'receipt',
    features: [
      'Invoice generation',
      'Billing management',
      'Sales tracking',
      'Business reports',
    ],
    technologies: ['React', 'Python', 'PostgreSQL', 'PDF Generation', 'Analytics Charts'],
    idealFor: 'Retail stores, wholesalers, service agencies & clinics',
    estimatedTimeline: '2 – 5 Weeks',
    buildSteps: [
      {
        step: '01',
        title: 'Invoice & Tax Schema',
        description: 'Design itemized billing, GST/tax calculation, and customer ledger database models.',
      },
      {
        step: '02',
        title: 'Rapid Billing Interface',
        description: 'Build keyboard-friendly invoice creation with instant totals and discount rules.',
      },
      {
        step: '03',
        title: 'PDF Export & Sales Reports',
        description: 'Generate downloadable invoices plus daily, monthly, and overdue payment reports.',
      },
      {
        step: '04',
        title: 'Cloud Sync & Backup',
        description: 'Secure multi-device access with encrypted authentication and automated backups.',
      },
    ],
    toolStack: [
      { name: 'React + TypeScript', role: 'Billing Workspace', purpose: 'Zero-lag item entry, live tax calculation, and clean tables.' },
      { name: 'Python FastAPI', role: 'Calculation & PDF Engine', purpose: 'Server-verified totals and structured PDF invoice generation.' },
      { name: 'PostgreSQL', role: 'Financial Ledger', purpose: 'ACID-compliant storage ensuring every invoice and payment stays accurate.' },
      { name: 'Analytics Charts', role: 'Business Insights', purpose: 'Visual revenue, top-product, and cashflow summaries.' },
    ],
    accentGradient: 'from-purple-500 to-indigo-500',
  },
  {
    id: 'ecommerce-websites',
    title: 'E-Commerce Websites',
    enquiryValue: 'E-Commerce Website',
    shortTagline: 'End-to-end online storefronts built to maximize conversions.',
    description:
      'Complete online shopping platforms featuring structured product catalogs, dynamic shopping carts, secure payment gateway integration, and order management.',
    detailedOverview:
      'Launch a modern digital storefront that customers trust. We build responsive product discovery flows, frictionless checkout experiences, payment integrations, and unified admin panels for inventory and fulfillment.',
    image: '/images/services/ecommerce.jpg',
    imageAlt: 'Modern dark-mode e-commerce storefront and checkout interface',
    icon: 'shopping',
    features: [
      'Online shopping websites',
      'Product management',
      'Shopping cart',
      'Payment integration',
      'Order management',
    ],
    technologies: ['React', 'TypeScript', 'FastAPI', 'Razorpay / Stripe', 'Supabase'],
    idealFor: 'D2C brands, retail businesses & specialty marketplaces',
    estimatedTimeline: '3 – 6 Weeks',
    buildSteps: [
      {
        step: '01',
        title: 'Catalog & Cart Architecture',
        description: 'Structure product categories, variants, pricing, and inventory tracking.',
      },
      {
        step: '02',
        title: 'Storefront & Shopping Cart UI',
        description: 'Build fast product filtering, search, wishlist, and slide-out cart experience.',
      },
      {
        step: '03',
        title: 'Payment Gateway & Webhooks',
        description: 'Integrate Razorpay/Stripe checkout with server-side payment signature verification.',
      },
      {
        step: '04',
        title: 'Order Management Dashboard',
        description: 'Equip your team with order status updates, tracking, and stock alerts.',
      },
    ],
    toolStack: [
      { name: 'React + Tailwind CSS', role: 'Storefront UI', purpose: 'Mobile-first product discovery and frictionless checkout.' },
      { name: 'FastAPI Backend', role: 'Order & Payment API', purpose: 'Secure price validation, cart totals, and payment webhook handling.' },
      { name: 'Razorpay / Stripe', role: 'Payments', purpose: 'UPI, cards, netbanking, and wallets with instant confirmation.' },
      { name: 'Supabase PostgreSQL', role: 'Catalog & Orders DB', purpose: 'Real-time stock counts, order history, and protected admin access.' },
    ],
    accentGradient: 'from-fuchsia-500 to-blue-500',
  },
  {
    id: 'mobile-apps',
    title: 'Android and iOS Applications',
    enquiryValue: 'Android Application',
    shortTagline: 'Fluid cross-platform and native mobile experiences.',
    description:
      'Intuitive Android and iOS mobile applications paired with thoughtful mobile UI/UX design and scalable cloud-connected application engineering.',
    detailedOverview:
      'Put your product in your users’ pockets. From interactive UI/UX prototypes to production-ready Android and iOS builds, we craft smooth, battery-conscious mobile apps backed by secure APIs.',
    image: '/images/services/mobile-apps.jpg',
    imageAlt: 'Android and iOS flagship mobile app UI/UX designs',
    icon: 'smartphone',
    features: [
      'Android applications',
      'iOS applications',
      'Mobile application UI/UX',
      'Application development',
    ],
    technologies: ['React Native', 'Flutter', 'TypeScript', 'REST APIs', 'Firebase / Supabase'],
    idealFor: 'Consumer startups, on-demand services & mobile-first teams',
    estimatedTimeline: '4 – 10 Weeks',
    buildSteps: [
      {
        step: '01',
        title: 'Mobile UX & Screen Flows',
        description: 'Design thumb-friendly navigation, onboarding, and interactive screen prototypes.',
      },
      {
        step: '02',
        title: 'Cross-Platform App Build',
        description: 'Develop Android & iOS screens with smooth gestures and native device features.',
      },
      {
        step: '03',
        title: 'API, Auth & Push Alerts',
        description: 'Connect secure REST APIs, user login, and real-time push notifications.',
      },
      {
        step: '04',
        title: 'Store Testing & Publishing',
        description: 'Test on physical Android/iOS devices and prepare Play Store / App Store builds.',
      },
    ],
    toolStack: [
      { name: 'React Native / Flutter', role: 'Mobile Framework', purpose: 'Single codebase delivering smooth native performance on Android & iOS.' },
      { name: 'TypeScript', role: 'App Reliability', purpose: 'Strong typing across screens, API responses, and state management.' },
      { name: 'FastAPI REST API', role: 'Cloud Backend', purpose: 'Centralized business logic, validation, and secure data sync.' },
      { name: 'Supabase / Firebase', role: 'Auth & Notifications', purpose: 'User authentication, cloud storage, and push notification delivery.' },
    ],
    accentGradient: 'from-cyan-400 to-violet-500',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Architecture-First Engineering',
    description:
      'Every product is built with clean separation of concerns, strict type safety, and modular code that grows effortlessly with your business.',
  },
  {
    title: 'Startup-Friendly Speed & Clarity',
    description:
      'Transparent milestones, honest technical guidance, and clear communication from initial idea to final deployment.',
  },
  {
    title: 'Security & Data Privacy Built In',
    description:
      'Input validation, encrypted authentication, role-based access, and zero exposed credentials across frontend and backend.',
  },
  {
    title: 'Design That Commands Trust',
    description:
      'Modern glassmorphic interfaces, purposeful motion design, and mobile-first layouts that elevate your brand presence.',
  },
];

export const DEVELOPMENT_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    description:
      'We analyze your business goals, define user flows, finalize tech stack choices, and map the database & API architecture.',
  },
  {
    step: '02',
    title: 'UI/UX & Interactive Prototyping',
    description:
      'We craft responsive layouts, brand visuals, and smooth micro-interactions focused on usability and conversion.',
  },
  {
    step: '03',
    title: 'Full-Stack Engineering',
    description:
      'Frontend, REST APIs, database schemas, and integrations are built iteratively with strict validation and clean code.',
  },
  {
    step: '04',
    title: 'Testing, Launch & Support',
    description:
      'Comprehensive cross-device QA, performance checks, cloud deployment, and ongoing guidance as your product scales.',
  },
];

export const DEMO_PROJECTS: PortfolioProject[] = [
  {
    id: 'demo-billpulse',
    title: 'BillPulse — Smart GST & Retail Billing Suite',
    category: 'Billing Software',
    summary: 'Automated invoice creation, stock alerts & daily revenue analytics.',
    description:
      'A concept demonstration of a modern retail billing and inventory workspace enabling instant thermal/PDF invoices, payment status tracking, and monthly sales reports.',
    image: '/images/services/billing-software.jpg',
    imageAlt: 'BillPulse dark-mode GST billing and sales dashboard concept',
    techStack: ['React', 'TypeScript', 'Python FastAPI', 'PostgreSQL'],
    highlights: ['One-click PDF invoices', 'Real-time sales dashboard', 'Customer ledger history'],
    accentColor: 'from-violet-500/30 via-blue-500/20 to-cyan-500/20',
    mockupLabel: 'SAMPLE / DEMO • BILLING UI',
    isDemo: true,
  },
  {
    id: 'demo-novacart',
    title: 'NovaCart — Modern D2C Commerce Storefront',
    category: 'E-Commerce',
    summary: 'High-speed product storefront with smart cart & order tracking.',
    description:
      'A sample e-commerce architecture showcasing category filtering, variant selection, persistent shopping cart, checkout flow, and merchant order management.',
    image: '/images/services/ecommerce.jpg',
    imageAlt: 'NovaCart online shopping storefront and cart UI concept',
    techStack: ['React', 'Tailwind CSS', 'Framer Motion', 'REST API'],
    highlights: ['Dynamic cart drawer', 'Filterable catalog', 'Order status timeline'],
    accentColor: 'from-fuchsia-500/30 via-purple-500/20 to-blue-500/20',
    mockupLabel: 'SAMPLE / DEMO • STOREFRONT',
    isDemo: true,
  },
  {
    id: 'demo-opsflow',
    title: 'OpsFlow — Custom Business Management Portal',
    category: 'Software Solutions',
    summary: 'Role-based internal operations, task automation & client CRM.',
    description:
      'A sample enterprise operations portal built to unify team workflows, automate approval pipelines, and monitor project milestones in one place.',
    image: '/images/services/software-solutions.jpg',
    imageAlt: 'OpsFlow custom enterprise management portal UI concept',
    techStack: ['React', 'FastAPI', 'Supabase', 'Role-Based Auth'],
    highlights: ['Role-based access', 'Automated task triggers', 'Audit logs & exports'],
    accentColor: 'from-blue-500/30 via-cyan-500/20 to-indigo-500/20',
    mockupLabel: 'SAMPLE / DEMO • ENTERPRISE OPS',
    isDemo: true,
  },
  {
    id: 'demo-velox-web',
    title: 'Velox Studio — High-Converting SaaS Landing Page',
    category: 'Web Pages',
    summary: 'Animated agency & SaaS web presence optimized for Core Web Vitals.',
    description:
      'A sample responsive marketing website featuring kinetic typography, interactive pricing toggles, and lead capture workflows.',
    image: '/images/services/web-pages.jpg',
    imageAlt: 'Velox Studio responsive SaaS web pages concept',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    highlights: ['Responsive mobile-first grid', 'SEO metadata', 'Accessible motion'],
    accentColor: 'from-indigo-500/30 via-violet-500/20 to-sky-500/20',
    mockupLabel: 'SAMPLE / DEMO • WEB DESIGN',
    isDemo: true,
  },
  {
    id: 'demo-swiftcare-app',
    title: 'SwiftCare — Patient & Appointment Mobile App',
    category: 'Mobile Apps',
    summary: 'Cross-platform Android & iOS companion with instant booking.',
    description:
      'A sample mobile UI/UX & app blueprint for clinics and service providers, featuring appointment slots, push reminders, and digital records.',
    image: '/images/services/mobile-apps.jpg',
    imageAlt: 'SwiftCare Android and iOS mobile app UI concept',
    techStack: ['React Native', 'TypeScript', 'FastAPI', 'Cloud Auth'],
    highlights: ['Android & iOS ready', 'Clean gesture navigation', 'Live slot availability'],
    accentColor: 'from-cyan-500/30 via-blue-500/20 to-purple-500/20',
    mockupLabel: 'SAMPLE / DEMO • MOBILE UI',
    isDemo: true,
  },
];

export const MAINTENANCE_PLANS = [
  {
    id: 'free-launch-care',
    badge: 'INCLUDED FREE • 3–4 MONTHS',
    title: 'Complimentary Launch Maintenance',
    subtitle: 'Included free with every KraveNet project after delivery',
    description:
      'Every website, billing software, e-commerce store, or mobile app includes 3 to 4 months of complimentary maintenance (based on project scope).',
    points: [
      'Bug fixes & stability monitoring',
      'Minor text, image & layout updates',
      'Security checks & uptime verification',
    ],
    accent: 'emerald' as const,
  },
  {
    id: 'extended-care',
    badge: 'AFTER 3–4 MONTHS • PAID PLAN',
    title: 'Extended Ongoing Maintenance',
    subtitle: 'Flexible paid support after your free period ends',
    description:
      'Once your complimentary 3–4 month support window finishes, you can continue with an affordable paid maintenance plan—with zero forced lock-in.',
    points: [
      'Cloud hosting, SSL & database health monitoring',
      'Regular backups & dependency security updates',
      'Priority technical support as your business scales',
    ],
    accent: 'sky' as const,
  },
] as const;

export const EXTRA_FEATURE_ADDONS: readonly string[] = [
  'Extra pages, custom sections & UI redesigns',
  'New admin dashboard modules, reports & analytics',
  'Role-based access controls, automated emails & alerts',
  'Third-party API integrations & workflow automations',
];

export const CLIENT_COMMITMENTS: ClientCommitmentItem[] = [
  {
    id: 'commit-1',
    badge: '01 · Direct Access',
    title: 'Direct Builder Communication',
    description:
      'Work directly with the engineering team—clear milestone updates, live preview links, and zero agency middlemen.',
    highlight: 'Weekly live progress demos',
  },
  {
    id: 'commit-2',
    badge: '02 · Full Ownership',
    title: 'Transparent Pricing & Ownership',
    description:
      'Upfront project quotes tailored for individuals and startups, with full ownership of your source code, design, and data.',
    highlight: '100% client code ownership',
  },
  {
    id: 'commit-3',
    badge: '03 · Built to Last',
    title: 'Security & Launch Support',
    description:
      'Every product ships with strict input validation, protected cloud databases, and dedicated post-launch guidance.',
    highlight: 'Security-first architecture',
  },
];

export const CLIENT_TYPE_OPTIONS: ClientType[] = [
  'Individual',
  'Startup',
  'Small Business',
  'Enterprise',
];

export const SERVICE_OPTIONS: ServiceOption[] = [
  'Web Pages',
  'Software Solution',
  'Billing Software',
  'E-Commerce Website',
  'Android Application',
  'iOS Application',
  'Other',
];

export const BUDGET_OPTIONS: BudgetOption[] = [
  'Below ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  'Above ₹1,00,000',
  'Not Decided',
];

