/**
 * DEMODESIGN-C — Slim, High-Signal Content Model
 * Written internally using the XYZ formula (Accomplished X, measured by Y, by doing Z)
 * with ZERO visible X/Y/Z labels. All facts & metrics strictly verified.
 */

export interface HeroMetric {
  value: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
  sub: string;
}

export interface ProjectCase {
  id: string;
  num: string;
  tag: string;
  title: string;
  context: string;
  period: string;
  liveDemo?: string;
  statusLabel: string;
  metrics: { val: string; label: string }[];
  flow: string[];
  bullets: string[]; // 3 crisp 1-line XYZ sentences (HTML <strong> allowed for metrics)
  stack: string[];
  links?: { label: string; url: string }[];
}

export interface AudienceTab {
  id: string;
  label: string;
  who: string;
  bottleneck: string;
  solution: string;
  proofMetric: string;
  proofContext: string;
}

export interface ProcessStep {
  step: string;
  name: string;
  action: string;
  deliverable: string;
}

export interface StackSkill {
  name: string;
  layer: 'DATA' | 'BACKEND' | 'ASYNC' | 'BI' | 'DEVOPS';
  proven: boolean;
  proof: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  impact: string;
}

export const SITE_META = {
  name: 'Md. Shah Abrar Zahin',
  shortName: 'Abrar Zahin',
  role: 'Business Backend & Data Architect',
  location: 'Dhaka, Bangladesh',
  email: 'abrar.bauet@gmail.com',
  phone: '+880 1334-317864',
  phoneRaw: '01334317864',
  github: 'https://github.com/abrarzayaan',
  linkedin: 'https://www.linkedin.com/in/mdshahabrarzayaan/',
};

export const HERO_DATA = {
  eyebrow: 'DHAKA, BD · 3+ YEARS PRODUCTION BACKEND & DATA SYSTEMS',
  headlineLine1: 'I architect backend systems',
  headlineLine2: 'your business ',
  headlineAccent: 'grows on.',
  lead: 'Slow reports, negative stock, and conflicting dashboards are architecture failures—not isolated bugs. I own the stack from relational data models to concurrency-safe APIs and verified reporting.',
  metrics: [
    { value: 45, decimals: 0, suffix: '% ↓', label: 'SQL Query Latency', sub: 'Under 500 ms across 300+ queries' },
    { value: 99.9, decimals: 1, suffix: '%', label: 'Production Uptime', sub: '1M+ daily enterprise DB records' },
    { value: 99.8, decimals: 1, suffix: '%', label: 'Report Accuracy', sub: 'Automated SQL validation' },
    { value: 0, decimals: 0, suffix: '', label: 'Inventory Leaks', sub: 'Deferred ACID handover locks' },
  ] as HeroMetric[],
};

export const PROJECTS: ProjectCase[] = [
  {
    id: 'onemed',
    num: '01',
    tag: 'DISTRIBUTED HEALTHCARE MARKETPLACE',
    title: 'OneMed — 4-Sided Pharma Marketplace & Supply Chain',
    context: '4 Unified Portals · 3 Installable PWAs · 10,000+ Catalog Engine',
    period: 'Production Architecture',
    liveDemo: 'https://onemed-frontend.onrender.com/',
    statusLabel: 'Live Demo Available',
    metrics: [
      { val: '4 Portals', label: 'Consumer · Pharmacy · Rider · Admin' },
      { val: '0 Leaks', label: 'Deferred Handover Stock Lock' },
      { val: '80% ↓', label: 'Merchant Onboarding Time' },
    ],
    flow: ['Consumer Order', 'Item Packing Guard', 'Single-Active Rider Lock', 'Handover Stock Sync'],
    bullets: [
      'Eliminated ghost inventory across distributed pharmacies with <strong>zero stock discrepancies</strong> by deferring ACID stock deduction to physical courier handover with idempotent auto-restoration.',
      'Cut new pharmacy catalog onboarding time by <strong>80% across 10,000+ SKUs</strong> by building a 5-tier relational ingestion engine with Levenshtein fuzzy typo healing and atomic 500-row batch commits.',
      'Delivered zero-friction mobile operations across <strong>4 portals and 3 standalone PWAs</strong> with a multi-vendor order state machine and strict single-active-delivery concurrency locks.',
    ],
    stack: ['Python', 'Django & DRF', 'PostgreSQL', 'React (TS)', 'Multi-Manifest PWA', 'Order FSM', 'Atomic DB Tx'],
  },
  {
    id: 'akt-enterprise',
    num: '02',
    tag: 'ENTERPRISE DATA & REPORTING',
    title: 'Enterprise Reporting Core — AKT Tobacco & AKT Leaf',
    context: 'System Engineer (Data Engineer) at Suffix IT LTD.',
    period: 'Jun 2023 – Aug 2026',
    statusLabel: 'Private Enterprise Core (NDA)',
    metrics: [
      { val: '45% ↓', label: 'SQL Latency (<500 ms)' },
      { val: '99.9%', label: 'Uptime (1M+ Daily Rows)' },
      { val: '99.8%', label: 'Validated Report Accuracy' },
    ],
    flow: ['1M+ Daily Ingest', 'Canonical Schema', 'Automated SQL Validator', '<500ms Trusted BI'],
    bullets: [
      'Cut slow enterprise reporting latency by <strong>45% (under 500 ms) across 300+ SQL queries</strong> and 5+ client databases by auditing execution plans and redesigning composite indexes.',
      'Automated <strong>20+ recurring extraction workflows with 35% faster delivery</strong> and 100% schema consistency by replacing manual spreadsheet pulls with canonical ETL pipelines.',
      'Raised executive report accuracy to <strong>99.8% (supporting +20% YoY sales)</strong> and achieved <strong>100% security compliance</strong> via automated SQL validation scripts and multi-environment RBAC.',
    ],
    stack: ['Oracle DB', 'PostgreSQL', 'Advanced SQL', 'Execution Plans', 'Indexing', 'ETL Automation', 'RBAC'],
  },
  {
    id: 'analytics-bi',
    num: '03',
    tag: 'DECISION BI & MULTI-SOURCE ETL',
    title: 'Multi-Source Sales ETL & Executive Forecasting BI',
    context: 'Open-Source Verified Analytics Systems',
    period: 'Python · Power BI · DAX',
    statusLabel: 'Internal BI · Code on GitHub',
    metrics: [
      { val: '1M+', label: 'Unstructured Rows Unified' },
      { val: '100%', label: 'Multi-Year Data Integrity' },
      { val: '3 Repos', label: 'Publicly Verifiable Code' },
    ],
    flow: ['Raw Scraped Data', 'Python / Pandas ETL', 'Star Schema', 'DAX YoY Forecast'],
    bullets: [
      'Consolidated <strong>1M+ unstructured e-commerce records</strong> into automated revenue forecasting models by building Python and Pandas scraping and cleansing pipelines.',
      'Unified multi-year fragmented enterprise sales sheets with <strong>100% data integrity</strong> by modeling canonical star schemas and custom Power BI DAX time-intelligence measures.',
      'Enabled targeted commercial segmentation across buyer demographics by structuring interactive Excel Power Query dashboards.',
    ],
    stack: ['Power BI', 'Custom DAX', 'Python', 'Pandas', 'Excel Power Query', 'Star Schema'],
    links: [
      { label: 'OneShop ETL', url: 'https://github.com/abrarzayaan/E-Commerce_OneShop_Sales_Analysis' },
      { label: 'Yearly Sales DAX', url: 'https://github.com/abrarzayaan/ShopYearly_sales_alalysis' },
      { label: 'Demographics BI', url: 'https://github.com/abrarzayaan/customers_bike_purchase_analysis_dashboard' },
    ],
  },
];

export const AUDIENCE_TABS: AudienceTab[] = [
  {
    id: 'slow-db',
    label: 'Slow DB & Reports',
    who: 'Scale-ups & Enterprises with sluggish dashboards',
    bottleneck: 'Reports time out during business hours and teams argue over mismatched numbers.',
    solution: 'Execution-plan audits, SQL refactoring, composite indexing, and automated SQL validation.',
    proofMetric: '45% ↓ Latency · 99.8% Accuracy',
    proofContext: 'Proven across 300+ queries & 5+ enterprise client systems',
  },
  {
    id: 'marketplace',
    label: 'Marketplaces & Fleet',
    who: 'Multi-vendor e-commerce, pharma, retail & delivery platforms',
    bottleneck: 'Concurrent checkouts cause negative stock, overselling, and broken rider payouts.',
    solution: 'PostgreSQL ACID row-level locking, finite order state machines, Redis cache, and Celery workers.',
    proofMetric: '0 Inventory Leaks · 4 Portals',
    proofContext: 'Proven in OneMed distributed supply chain architecture',
  },
  {
    id: 'manual-ops',
    label: 'Manual Excel Ops',
    who: 'Distribution, manufacturing & commercial operations teams',
    bottleneck: 'Critical daily reporting still depends on copy-paste Excel sheets and manual reconciliation.',
    solution: 'Automated Python/SQL ETL pipelines feeding canonical schemas and Power BI DAX layers.',
    proofMetric: '20+ Workflows · 35% Faster',
    proofContext: 'Supported +20% YoY commercial sales volume',
  },
  {
    id: 'scale-security',
    label: 'Scale & Governance',
    who: 'Teams preparing for 5× traffic or strict compliance audits',
    bottleneck: 'A single service slowdown stops order intake, and database permissions are too broad.',
    solution: 'Decoupled async queues, clean failure boundaries, JWT auth, and multi-environment RBAC.',
    proofMetric: '99.9% Uptime · 100% RBAC',
    proofContext: 'Zero compromises on auditability or busy-day resilience',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    name: 'Discover',
    action: 'Pinpoint where the business is losing time, revenue, or data trust.',
    deliverable: 'Plain-language scope & target KPI',
  },
  {
    step: '02',
    name: 'Diagnose',
    action: 'Audit schemas, SQL execution plans, concurrency races, and failure points.',
    deliverable: 'Prioritized bottleneck findings',
  },
  {
    step: '03',
    name: 'Architect',
    action: 'Design the canonical data model and service topology for 5×–10× growth.',
    deliverable: 'Blueprint with explicit trade-offs',
  },
  {
    step: '04',
    name: 'Build',
    action: 'Implement clean APIs, domain logic, ETL pipelines, and automated checks.',
    deliverable: 'Tested production codebase',
  },
  {
    step: '05',
    name: 'Harden',
    action: 'Add ACID locking, Redis caching, Celery async queues, and strict RBAC.',
    deliverable: 'Busy-day load-safe deployment',
  },
  {
    step: '06',
    name: 'Prove',
    action: 'Benchmark before/after query latency, accuracy, and operational turnaround.',
    deliverable: 'Verified performance report',
  },
];

export const STACK_SKILLS: StackSkill[] = [
  { name: 'Oracle DB', layer: 'DATA', proven: true, proof: '99.9% uptime across 1M+ daily enterprise rows at Suffix IT (AKT).' },
  { name: 'PostgreSQL', layer: 'DATA', proven: true, proof: 'Enterprise reporting & OneMed ACID concurrency locking.' },
  { name: 'Advanced SQL', layer: 'DATA', proven: true, proof: '45% latency cut (<500ms) across 300+ refactored queries.' },
  { name: 'Execution Plans & Indexing', layer: 'DATA', proven: true, proof: 'Query bottleneck audits across 5+ enterprise client databases.' },
  { name: 'Python', layer: 'BACKEND', proven: true, proof: 'Core language for OneMed APIs, Celery workers & Pandas ETL.' },
  { name: 'Django & DRF', layer: 'BACKEND', proven: true, proof: '4-portal marketplace backend, Order FSM & N+1 elimination.' },
  { name: 'JWT & Dynamic RBAC', layer: 'BACKEND', proven: true, proof: '100% security compliance across multi-environment systems.' },
  { name: 'React (TypeScript)', layer: 'BACKEND', proven: true, proof: 'Multi-manifest PWA frontends for OneMed consumer, merchant & rider portals.' },
  { name: 'Redis', layer: 'ASYNC', proven: true, proof: 'Hot catalog caching and async message broker.' },
  { name: 'Celery Workers', layer: 'ASYNC', proven: true, proof: 'Non-blocking notifications, invoicing & stock reconciliation.' },
  { name: 'ETL Pipelines', layer: 'ASYNC', proven: true, proof: '20+ automated extraction & normalization workflows.' },
  { name: 'Power BI & DAX', layer: 'BI', proven: true, proof: 'Executive YoY & seasonality dashboards (+20% sales support).' },
  { name: 'Pandas & Power Query', layer: 'BI', proven: true, proof: 'Consolidated 1M+ unstructured transaction records.' },
  { name: 'Linux & Git', layer: 'DEVOPS', proven: true, proof: 'Daily production environment operations & release workflows.' },
  { name: 'FastAPI', layer: 'BACKEND', proven: false, proof: 'Working knowledge for high-speed async Python endpoints.' },
  { name: 'Apache Airflow', layer: 'ASYNC', proven: false, proof: 'Working knowledge for DAG workflow scheduling.' },
  { name: 'Docker & Kubernetes', layer: 'DEVOPS', proven: false, proof: 'Working knowledge for containerized service deployments.' },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    period: '2026 – Present',
    role: 'End-to-End Business Backend Architect',
    org: 'Independent · Data & Distributed Systems',
    impact: 'Architecting OneMed (4-sided pharma marketplace, 3 PWAs, zero inventory leaks) and resilient data platforms for growth-stage teams.',
  },
  {
    period: 'Jun 2023 – Aug 2026',
    role: 'System Engineer (Data Engineer)',
    org: 'Suffix IT LTD. · AKT Tobacco & AKT Leaf',
    impact: 'Sustained 99.9% uptime on 1M+ daily rows, cut SQL latency 45% (<500ms) across 300+ queries, automated 20+ ETL pipelines (99.8% accuracy).',
  },
  {
    period: 'Feb 2023 – May 2023',
    role: 'SQL Development Intern',
    org: 'Suffix IT LTD.',
    impact: 'Delivered normalized reporting schemas on Oracle & PostgreSQL; promoted to full-time System Engineer within 4 months.',
  },
  {
    period: '2018 – 2022',
    role: 'B.Sc. in Computer Science & Engineering',
    org: 'BAUET · Thesis: YOLOv3 vs. YOLOv7 Object Detection',
    impact: 'Strong algorithmic, relational database, and systems engineering foundation.',
  },
];
