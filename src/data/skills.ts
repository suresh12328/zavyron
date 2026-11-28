export type SkillFocusLabel = 'Core Focus' | 'Working Knowledge' | 'Foundational';

export interface SkillItem {
  name: string;
  focus: SkillFocusLabel;
  /** Editable 0-100 emphasis value for visual clarity; adjust in src/data/skills.ts */
  levelPercent: number;
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  items: SkillItem[];
}

/**
 * Editable technical skill categories.
 * Levels represent editable portfolio focus indicators rather than formal certifications.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Accessible interfaces, responsive architecture, and type-safe UI engineering.',
    items: [
      { name: 'HTML', focus: 'Core Focus', levelPercent: 90 },
      { name: 'CSS', focus: 'Core Focus', levelPercent: 88 },
      { name: 'JavaScript', focus: 'Core Focus', levelPercent: 86 },
      { name: 'React', focus: 'Core Focus', levelPercent: 85 },
      { name: 'TypeScript', focus: 'Core Focus', levelPercent: 84 },
    ],
  },
  {
    id: 'programming',
    category: 'Programming',
    description: 'Systems fundamentals, algorithmic problem-solving, and scripting.',
    items: [
      { name: 'C', focus: 'Working Knowledge', levelPercent: 75 },
      { name: 'C++', focus: 'Working Knowledge', levelPercent: 76 },
      { name: 'Python', focus: 'Core Focus', levelPercent: 84 },
    ],
  },
  {
    id: 'backend',
    category: 'Backend',
    description: 'Application logic, structured API design, and server-side workflows.',
    items: [
      { name: 'Node.js', focus: 'Working Knowledge', levelPercent: 78 },
      { name: 'REST APIs', focus: 'Working Knowledge', levelPercent: 80 },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    description: 'Relational data modeling, SQL queries, and managed data platforms.',
    items: [
      { name: 'PostgreSQL', focus: 'Working Knowledge', levelPercent: 76 },
      { name: 'Supabase', focus: 'Working Knowledge', levelPercent: 74 },
    ],
  },
  {
    id: 'ai',
    category: 'AI',
    description: 'Applied AI tooling, workflow automation, and foundational ML concepts.',
    items: [
      { name: 'AI Tools', focus: 'Core Focus', levelPercent: 85 },
      { name: 'Machine Learning Concepts', focus: 'Foundational', levelPercent: 70 },
      { name: 'Automation', focus: 'Working Knowledge', levelPercent: 80 },
    ],
  },
  {
    id: 'cyber-security',
    category: 'Cyber Security',
    description: 'Defensive fundamentals, operating systems, and application security literacy.',
    items: [
      { name: 'Linux', focus: 'Working Knowledge', levelPercent: 78 },
      { name: 'Networking', focus: 'Working Knowledge', levelPercent: 76 },
      { name: 'OWASP Concepts', focus: 'Working Knowledge', levelPercent: 75 },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Version control, collaborative workflows, and daily engineering environments.',
    items: [
      { name: 'Git', focus: 'Core Focus', levelPercent: 86 },
      { name: 'GitHub', focus: 'Core Focus', levelPercent: 85 },
      { name: 'VS Code', focus: 'Core Focus', levelPercent: 90 },
    ],
  },
];
