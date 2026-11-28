export type ProjectCategory =
  | 'All'
  | 'Web Development'
  | 'AI & Machine Learning'
  | 'Cyber Security'
  | 'Software';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Web Development',
  'AI & Machine Learning',
  'Cyber Security',
  'Software',
];

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  sampleLabel: 'Sample Concept Project';
  description: string;
  architectureSummary: string;
  techStack: string[];
  image?: string;
  visualPattern: 'ai' | 'cyber' | 'cloud' | 'software' | 'web';
  demoUrl: string;
  githubUrl: string;
  highlights: string[];
}

/**
 * Editable portfolio showcase items.
 * Note: All initial entries are explicitly marked as Sample Concept Projects
 * and can be replaced with verified live projects at any time.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'neural-workflow-studio',
    title: 'Neural Workflow Studio Concept',
    category: 'AI & Machine Learning',
    sampleLabel: 'Sample Concept Project',
    description:
      'A modular interface concept for designing structured AI automation pipelines with explicit validation stages and human review checkpoints.',
    architectureSummary:
      'Demonstrates a node-based state model separating input sanitization, context enrichment, deterministic rule checks, and formatted output rendering.',
    techStack: ['React', 'TypeScript', 'Python', 'Tailwind CSS'],
    image: '/src/assets/images/project_ai_analytics_1795874087545.jpg',
    visualPattern: 'ai',
    demoUrl: '#preview-neural-workflow',
    githubUrl: 'https://github.com/topics/machine-learning',
    highlights: [
      'Stage-by-stage deterministic pipeline validation',
      'Transparent prompt & schema inspection panel',
      'Accessible keyboard-navigable workflow steps',
    ],
  },
  {
    id: 'aegis-defensive-posture',
    title: 'Aegis Defensive Posture Inspector',
    category: 'Cyber Security',
    sampleLabel: 'Sample Concept Project',
    description:
      'An educational cybersecurity dashboard concept illustrating HTTP security headers, TLS configuration basics, and OWASP defensive hardening checklists.',
    architectureSummary:
      'Built purely for authorized security awareness and defensive learning—never performs scanning or exploitation against external targets.',
    techStack: ['TypeScript', 'Linux', 'OWASP Concepts', 'Node.js'],
    image: '/src/assets/images/project_cyber_shield_1795874089658.jpg',
    visualPattern: 'cyber',
    demoUrl: '#preview-aegis-defensive',
    githubUrl: 'https://github.com/topics/cybersecurity',
    highlights: [
      'Interactive Content-Security-Policy & HSTS reference guide',
      'Client-side password entropy educational estimator',
      'Authorized defensive audit checklist workflow',
    ],
  },
  {
    id: 'stratos-cloud-portal',
    title: 'Stratos Cloud Topology Portal',
    category: 'Web Development',
    sampleLabel: 'Sample Concept Project',
    description:
      'A responsive web application concept for visualizing multi-region deployment stages, environment health checklists, and release documentation.',
    architectureSummary:
      'Focuses on clean data density, tabular numerical alignment, dark/light theme parity, and zero-dependency SVG topology views.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    image: '/src/assets/images/project_cloud_mesh_1795874090040.jpg',
    visualPattern: 'cloud',
    demoUrl: '#preview-stratos-cloud',
    githubUrl: 'https://github.com/topics/cloud-computing',
    highlights: [
      'Responsive grid architecture for 390px to 1440px viewports',
      'Structured deployment readiness verification flows',
      'Dual-theme WCAG AA contrast compliance',
    ],
  },
  {
    id: 'core-cli-task-engine',
    title: 'Core Systems Task Scheduler',
    category: 'Software',
    sampleLabel: 'Sample Concept Project',
    description:
      'A lightweight systems engineering utility concept exploring deterministic queue scheduling, memory-safe data structures, and clean CLI ergonomics.',
    architectureSummary:
      'Designed around modular C++ and Python core algorithms paired with a crisp web documentation and benchmark explorer.',
    techStack: ['C++', 'Python', 'PostgreSQL', 'Git'],
    visualPattern: 'software',
    demoUrl: '#preview-core-scheduler',
    githubUrl: 'https://github.com/topics/software-engineering',
    highlights: [
      'Priority queue scheduling simulation model',
      'Clean separation of core logic and interface layer',
      'Unit-tested state transition rules',
    ],
  },
];
