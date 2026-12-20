import type {
  BudgetOption,
  ClientType,
  PortfolioProject,
  ProcessStep,
  ServiceItem,
  ServiceOption,
  TestimonialItem,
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

export const DEMO_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'demo-t1',
    name: 'Aarav Mehta',
    role: 'Founder, RetailFlow (Sample Persona)',
    quote:
      'Demonstrates the clarity and speed clients can expect from KraveNet when digitizing daily billing and inventory workflows.',
    projectType: 'Sample Billing Software Concept',
    isDemo: true,
  },
  {
    id: 'demo-t2',
    name: 'Priya Nair',
    role: 'Creative Lead, StudioVibe (Sample Persona)',
    quote:
      'Showcases how KraveNet blends dark futuristic UI craft with responsive engineering for standout startup web launches.',
    projectType: 'Sample Business Website Concept',
    isDemo: true,
  },
  {
    id: 'demo-t3',
    name: 'Rohan Kulkarni',
    role: 'Product Manager, QuickMart (Sample Persona)',
    quote:
      'Illustrates KraveNet’s structured approach to building reliable e-commerce checkout experiences and mobile-ready interfaces.',
    projectType: 'Sample E-Commerce Concept',
    isDemo: true,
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

