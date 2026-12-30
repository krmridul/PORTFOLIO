export type ProjectCategory = 'All' | 'Live Production' | 'Academic';

export interface SecurityAuditCheck {
  id: string;
  label: string;
  status: string;
  detail: string;
  layer: string;
}

export interface TrustBenefit {
  number: string;
  title: string;
  description: string;
  highlight: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryLabel: string;
  summary: string;
  liveUrl?: string;
  ctaLabel: string;
  secondaryLabel: string;
  image?: string;
  imageAlt?: string;
  architectureHighlights: string[];
  stackLabel: string;
}

export interface PricingTier {
  id: string;
  tier: string;
  name: string;
  priceRange: string;
  delivery: string;
  features: string;
  idealFor: string;
  packageValue: string;
  recommended?: boolean;
}

export interface AdvancedSolution {
  id: string;
  name: string;
  price: string;
  delivery: string;
  description: string;
  highlights: string[];
  packageValue: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DEVELOPER_PROFILE = {
  brand: 'mskodex labs.dev',
  name: 'M.sharma @mskodex Labs',
  education: 'B.Tech in Computer Science & Engineering (CSE)',
  badge: 'AI-Powered Fast Delivery • Launch in 2–5 Days',
  headline: 'I Build Secure, Revenue-Ready Websites & Web Apps — 3x Faster with AI.',
  subheadline:
    'Combining a B.Tech CSE engineering foundation with modern AI-accelerated development workflows, I help businesses, schools, coaching institutes, and startups launch high-speed websites and locked digital stores in days instead of weeks.',
  email: 'devmrityunjaykr@gmail.com',
  whatsappBase: 'https://wa.me/916206455413',
  whatsappDisplay: '+91 6206455413',
};

export const SECURITY_AUDIT_CHECKS: SecurityAuditCheck[] = [
  {
    id: 'auth',
    label: 'Auth',
    status: 'OTP + Email',
    layer: 'Identity Verification',
    detail:
      'Dual-path student verification with one-time passwords and email confirmation before any course or PDF entitlement is issued.',
  },
  {
    id: 'payment',
    label: 'Payment',
    status: 'Gateway Verified',
    layer: 'Webhook Integrity',
    detail:
      'Server-side cryptographic signature verification validates Razorpay/UPI transactions before unlocking lifetime library access.',
  },
  {
    id: 'delivery',
    label: 'File Delivery',
    status: 'JWT Token Proxy',
    layer: '/api/secure-pdf/download',
    detail:
      'Short-lived signed JWT tokens authorize each stream through a custom API proxy with Cache-Control: no-store, no-cache headers.',
  },
  {
    id: 'storage',
    label: 'Direct Storage URL',
    status: 'Hidden/Blocked',
    layer: 'Bucket Isolation',
    detail:
      'Raw cloud storage URLs are never exposed to the browser, preventing link sharing, scraping, and unauthorized direct downloads.',
  },
];

export const TRUST_BENEFITS: TrustBenefit[] = [
  {
    number: '01.',
    title: '3x Faster Delivery',
    highlight: '2–5 Day Turnaround',
    description:
      'Modern AI-assisted coding workflow cuts development time from weeks to just 2–5 days.',
  },
  {
    number: '02.',
    title: 'Cost-Effective Pricing',
    highlight: 'Lean Engineering Cost',
    description:
      'Faster execution means lower development costs without compromising on custom UI quality.',
  },
  {
    number: '03.',
    title: 'Human-Verified Security',
    highlight: 'CSE-Audited Architecture',
    description:
      'Every AI-generated module is audited with CSE fundamentals—locking Firebase rules, APIs, and payment webhooks.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'notesvidya',
    title: 'NotesVidya',
    category: 'Live Production',
    categoryLabel: 'Live Production · notesvidya.store',
    summary:
      'Live digital notes & e-learning marketplace built from scratch for students. Engineered with a custom Token-Gated API Proxy (/api/secure-pdf/download), JWT verification, no-cache, no-store headers, OTP/email authentication, and payment gateway integration to prevent unauthorized PDF link sharing.',
    liveUrl: 'https://notesvidya.store',
    ctaLabel: 'Visit Live Website',
    secondaryLabel: 'Inspect Security Flow',
    stackLabel: 'JWT Proxy · OTP & Email Auth · Payment Gateway · Anti-Leak PDF Streaming',
    architectureHighlights: [
      'Custom /api/secure-pdf/download proxy verifies user ownership and active session JWT before streaming bytes.',
      'Strict Cache-Control: no-store, no-cache response headers block browser cache reuse and proxy link leaks.',
      'OTP + Email authentication paired with server-verified payment gateway webhooks for automated library unlocks.',
      'Zero direct cloud storage URLs exposed in client HTML, network payloads, or downloadable metadata.',
    ],
  },
  {
    id: 'hr-task-tracker',
    title: 'HR Task Tracker',
    category: 'Academic',
    categoryLabel: 'B.Tech CSE Academic Project',
    summary:
      'Internal employee workflow & task management web application built during B.Tech CSE featuring Role-Based Access Control (separate HR Admin and Employee dashboards), task creation, deadline tracking, and status pipelines (Pending, In-Progress, Completed).',
    ctaLabel: 'Preview Role Dashboards',
    secondaryLabel: 'View Workflow Details',
    image: '/src/assets/images/project_hr_tracker_1798521363127.jpg',
    imageAlt: 'HR Task Tracker dark-mode Kanban workflow dashboard preview',
    stackLabel: 'RBAC Dashboards · Deadline Tracking · Pending / In-Progress / Completed Pipeline',
    architectureHighlights: [
      'Strict Role-Based Access Control separates HR Admin controls from Employee task execution workspaces.',
      'HR Admins create assignments, set due dates, assign owners, and review cross-team pipeline bottlenecks.',
      'Employees see scoped priorities and advance tasks cleanly across Pending, In-Progress, and Completed stages.',
      'Structured relational state logic engineered as a B.Tech CSE coursework milestone.',
    ],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'tier-1',
    tier: 'Tier 1',
    name: 'Single-Page Landing Site',
    priceRange: 'Starting ₹1,499/-',
    delivery: '1–2 Days',
    features:
      '1 long-scroll responsive page (Home, About, Services, Gallery, Contact), direct WhatsApp chat button, free static hosting setup.',
    idealFor: 'Local businesses, tutors & quick launches',
    packageValue: 'Tier 1 — Single-Page Landing Site (Starting ₹1,499/-)',
  },
  {
    id: 'tier-2',
    tier: 'Tier 2',
    name: 'Multi-Page Business Website',
    priceRange: '₹4,500 – ₹6,999',
    delivery: '3–4 Days',
    features:
      '4–5 dedicated pages (Home, About Us, Courses/Services, Gallery, Inquiry Form), SEO-friendly structure, mobile-first UI.',
    idealFor: 'Schools, coaching institutes & growing brands',
    packageValue: 'Tier 2 — Multi-Page Business Website (₹4,500 – ₹6,999)',
    recommended: true,
  },
  {
    id: 'tier-3',
    tier: 'Tier 3',
    name: 'Dynamic Info Site with Admin Panel',
    priceRange: '₹7,999 – ₹10,999',
    delivery: '4–6 Days',
    features:
      'Custom admin login for schools/coaching centers to update notices, photos, or blogs anytime without coding.',
    idealFor: 'Institutes posting frequent updates & notices',
    packageValue: 'Tier 3 — Dynamic Info Site with Admin Panel (₹7,999 – ₹10,999)',
  },
];

export const ADVANCED_SOLUTIONS: AdvancedSolution[] = [
  {
    id: 'digital-store',
    name: 'Digital Notes & Course Storefront',
    price: 'Starting ₹6,999',
    delivery: '4–6 Days',
    description:
      'Complete branded store like NotesVidya with anti-leak PDF delivery, student lifetime library, and admin upload panel.',
    highlights: [
      'Token-gated PDF API proxy & blocked storage URLs',
      'Student OTP/Email login with lifetime purchase library',
      'Admin upload dashboard for notes, batches & pricing',
    ],
    packageValue: 'Digital Notes & Course Storefront (Starting ₹6,999)',
  },
  {
    id: 'payment-otp',
    name: 'Payment Gateway & OTP Integration',
    price: 'Starting ₹2,999',
    delivery: '1–2 Days',
    description:
      'Add Razorpay/UPI payments, mobile OTP login, email verification, and webhook security to existing sites.',
    highlights: [
      'Razorpay / UPI checkout with signed webhook checks',
      'Mobile OTP & email verification auth flows',
      'Clean drop-in integration for your live site',
    ],
    packageValue: 'Payment Gateway & OTP Integration (Starting ₹2,999)',
  },
];

export const PACKAGE_OPTIONS: string[] = [
  ...PRICING_TIERS.map((t) => t.packageValue),
  ...ADVANCED_SOLUTIONS.map((s) => s.packageValue),
  'Other',
];

export const PRICING_NOTE =
  'Note: Development charges only. Domain name (.in/.com) is billed separately at actual cost, with free hosting options available via GitHub Pages/Netlify.';

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'ai-security',
    question: 'How does AI-assisted development deliver faster without hurting security?',
    answer:
      'AI accelerates repetitive UI scaffolding and boilerplate so builds move from weeks to 2–5 days. Every authentication flow, Firebase security rule, API endpoint, and payment webhook is then manually reviewed and hardened using core B.Tech CSE engineering principles before deployment.',
  },
  {
    id: 'domain-hosting',
    question: 'Who owns the domain name, source code, and hosting account?',
    answer:
      'You keep 100% ownership. Domains (.in or .com) are purchased in your own name at actual registrar cost—zero hidden markup. For informational websites, I can set up free, reliable hosting on GitHub Pages or Netlify connected directly to your accounts.',
  },
  {
    id: 'pdf-piracy',
    question: 'How does PDF anti-piracy protection work on digital note stores?',
    answer:
      'Just like on notesvidya.store, raw storage URLs are never exposed to the browser. Instead, a custom API proxy (/api/secure-pdf/download) checks the student’s signed JWT session and purchase record before streaming the file with no-cache, no-store headers—stopping casual link sharing and unauthorized downloads.',
  },
  {
    id: 'revisions',
    question: 'Are revisions included after the first preview is ready?',
    answer:
      'Yes. Every project package includes 2 free revision rounds after you review the staging preview. That covers copy updates, layout refinements, color tweaks, and image swaps so the launched site matches your exact requirements.',
  },
];
