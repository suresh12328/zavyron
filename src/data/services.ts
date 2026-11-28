export type ServiceIconKey =
  | 'brain'
  | 'shield'
  | 'globe'
  | 'cloud'
  | 'cpu';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  icon: ServiceIconKey;
  summary: string;
  capabilities: string[];
  approach: string;
  deliverables: string[];
  ethicalNote?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-ml',
    number: '01',
    title: 'AI & Machine Learning',
    icon: 'brain',
    summary:
      'Designing practical AI workflows, automation pipelines, and intelligent software concepts built for reliability and human oversight.',
    capabilities: [
      'Artificial Intelligence',
      'AI Automation',
      'Intelligent Applications',
      'Machine Learning Concepts',
    ],
    approach:
      'We focus on structured data pipelines, clear prompt and model evaluation patterns, and deterministic application guardrails so intelligent features behave predictably.',
    deliverables: [
      'Workflow automation architecture & orchestration',
      'Structured AI interface & validation prototypes',
      'Machine learning concept modeling & documentation',
    ],
  },
  {
    id: 'cyber-security',
    number: '02',
    title: 'Cyber Security',
    icon: 'shield',
    summary:
      'Promoting defensive resilience through ethical hacking education, security awareness, network hardening concepts, and structured risk reviews.',
    capabilities: [
      'Ethical Hacking Education',
      'Security Awareness',
      'Network Security',
      'Vulnerability Assessment Concepts',
    ],
    approach:
      'All cybersecurity material and demonstrations are strictly designed for authorized defensive learning, secure coding literacy, and proactive vulnerability prevention.',
    deliverables: [
      'Defensive OWASP Top 10 educational checklists',
      'Network segmentation & transport security concepts',
      'Authorized security awareness workshops & guides',
    ],
    ethicalNote:
      'Presented strictly for authorized, ethical, and defensive security education.',
  },
  {
    id: 'web-development',
    number: '03',
    title: 'Web Development',
    icon: 'globe',
    summary:
      'Crafting fast, accessible, and responsive web applications with clean TypeScript architecture and disciplined interface design.',
    capabilities: [
      'Modern Website Development',
      'Responsive Web Applications',
      'Frontend Development',
      'UI/UX Design',
    ],
    approach:
      'Every interface is built mobile-first with semantic HTML, WCAG AA color contrast, keyboard accessibility, and modular component design.',
    deliverables: [
      'Responsive React & TypeScript web applications',
      'Design systems with dark and light theme parity',
      'Performance-optimized static & SPA deployments',
    ],
  },
  {
    id: 'cloud-computing',
    number: '04',
    title: 'Cloud Computing',
    icon: 'cloud',
    summary:
      'Architecting scalable cloud infrastructure patterns, automated deployment workflows, and resilient service topologies.',
    capabilities: [
      'Cloud Infrastructure',
      'Cloud Technologies',
      'DevOps Concepts',
      'Deployment Solutions',
    ],
    approach:
      'We emphasize reproducible infrastructure concepts, clean CI/CD build pipelines, environment isolation, and cost-aware scaling fundamentals.',
    deliverables: [
      'Modern cloud deployment architecture blueprints',
      'CI/CD workflow automation concepts',
      'Containerization & static edge hosting setups',
    ],
  },
  {
    id: 'it-solutions',
    number: '05',
    title: 'IT Solutions',
    icon: 'cpu',
    summary:
      'Delivering tailored software engineering guidance, digital transformation roadmaps, and structured technology education.',
    capabilities: [
      'Software Solutions',
      'Technical Consulting',
      'Digital Transformation',
      'Technology Education',
    ],
    approach:
      'We bridge technical architecture with real operational clarity—helping teams adopt maintainable tooling without unnecessary complexity.',
    deliverables: [
      'Modular software architecture & technical reviews',
      'Digital workflow modernization roadmaps',
      'Developer & digital literacy educational resources',
    ],
  },
];
