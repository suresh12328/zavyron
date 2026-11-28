export type ArticleCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Cyber Security'
  | 'Web Development'
  | 'Cloud Computing'
  | 'Technology News';

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'All',
  'Artificial Intelligence',
  'Cyber Security',
  'Web Development',
  'Cloud Computing',
  'Technology News',
];

export interface ArticleItem {
  id: string;
  title: string;
  category: Exclude<ArticleCategory, 'All'>;
  readingTime: string;
  publishedLabel: string;
  isExample: true;
  excerpt: string;
  image?: string;
  visualAccent: 'blue' | 'cyan' | 'purple';
  content: string[];
}

/**
 * Editable technology insights articles.
 * All initial articles are clearly marked as Example Articles.
 */
export const ARTICLES: ArticleItem[] = [
  {
    id: 'structured-ai-systems',
    title: 'Designing Deterministic Guardrails Around AI Workflows',
    category: 'Artificial Intelligence',
    readingTime: '5 min read',
    publishedLabel: 'Example Article',
    isExample: true,
    excerpt:
      'Why pairing probabilistic language models with strict TypeScript schema validation and human review checkpoints produces more reliable software.',
    image: '/src/assets/images/article_ai_frontier_1795874088730.jpg',
    visualAccent: 'purple',
    content: [
      'Modern AI capabilities unlock powerful new interfaces, yet software reliability still depends on deterministic boundaries. Treating model outputs as untrusted inputs—just like user form submissions or third-party API payloads—helps engineering teams prevent cascading failures.',
      'A practical pattern separates intent classification, verified context retrieval, and strict schema validation. By keeping business rules in pure, unit-tested TypeScript functions rather than inside prompts, teams can verify edge cases in milliseconds.',
      'At ZAVYRON, our AI Lab experiments focus on clarity, predictable fallback states, and transparent human oversight—ensuring intelligent tools assist real workflows without obscuring how decisions are made.',
    ],
  },
  {
    id: 'defensive-security-by-design',
    title: 'Defensive Security by Design: Lessons from OWASP Fundamentals',
    category: 'Cyber Security',
    readingTime: '6 min read',
    publishedLabel: 'Example Article',
    isExample: true,
    excerpt:
      'An educational overview of how least-privilege access, input validation, and browser security headers prevent common web vulnerabilities early.',
    image: '/src/assets/images/article_cyber_defense_1795874090721.jpg',
    visualAccent: 'cyan',
    content: [
      'Effective cybersecurity begins long before an audit—it starts in everyday architectural choices. Understanding common failure classes such as broken access control, injection risks, and misconfigured security headers empowers developers to write safer software from day one.',
      'Authoring explicit authorization checks, parameterizing database queries, and enforcing strict Content-Security-Policy rules dramatically narrows the attack surface of modern web applications.',
      'All ZAVYRON security notes and interactive lab tools are created strictly for authorized, ethical defensive education so engineers and learners can strengthen the systems they build.',
    ],
  },
  {
    id: 'accessible-dark-light-ui',
    title: 'Engineering Accessible Dual-Theme Interfaces in Tailwind CSS',
    category: 'Web Development',
    readingTime: '4 min read',
    publishedLabel: 'Example Article',
    isExample: true,
    excerpt:
      'How semantic color tokens, WCAG contrast ratios, and reduced-motion preferences keep futuristic dark interfaces legible on every screen.',
    visualAccent: 'blue',
    content: [
      'Futuristic interfaces often sacrifice readability in favor of heavy glow effects. True visual craft balances atmospheric depth with crisp typographic hierarchy and verifiable contrast ratios across both dark and light modes.',
      'Using CSS custom properties paired with Tailwind CSS v4 @custom-variant dark rules eliminates mismatched surfaces—where dark text accidentally renders on dark cards during theme transitions.',
      'Combining semantic HTML landmarks, keyboard focus indicators, and prefers-reduced-motion support ensures that modern web experiences remain fast, inclusive, and effortless to navigate.',
    ],
  },
  {
    id: 'cloud-resilience-patterns',
    title: 'Practical Cloud Infrastructure Habits for Small Engineering Teams',
    category: 'Cloud Computing',
    readingTime: '5 min read',
    publishedLabel: 'Example Article',
    isExample: true,
    excerpt:
      'From reproducible static edge builds to clear environment separation, simple operational habits outperform overly complex cloud topologies.',
    visualAccent: 'blue',
    content: [
      'Cloud platforms offer hundreds of managed services, but complexity is often the primary source of operational fragility. Starting with clean build pipelines, isolated staging environments, and minimal surface area keeps deployments predictable.',
      'Static frontends paired with decoupled API boundaries reduce latency, simplify caching, and eliminate unnecessary server maintenance when persistence is not required.',
      'Documenting architecture decisions alongside infrastructure configuration helps future maintainers understand not just how a system runs, but why each trade-off was chosen.',
    ],
  },
  {
    id: 'edge-ai-and-open-standards',
    title: 'The Shift Toward Lightweight Edge Computing & Open Web Standards',
    category: 'Technology News',
    readingTime: '4 min read',
    publishedLabel: 'Example Article',
    isExample: true,
    excerpt:
      'Exploring how modern browser APIs, WebAssembly, and compact models are bringing faster, privacy-preserving computation closer to users.',
    visualAccent: 'cyan',
    content: [
      'Across the broader technology landscape, computation is increasingly moving closer to the user’s device. Advances in browser runtimes and compact inference engines allow routine tasks to execute locally with lower latency and stronger data privacy.',
      'Meanwhile, open web standards continue to mature—enabling rich interactive 3D visualizations, accessible controls, and resilient offline-ready experiences without proprietary plugins.',
      'Following these developments helps engineers choose durable web primitives that remain maintainable across evolving hardware and browser ecosystems.',
    ],
  },
];
