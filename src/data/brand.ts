export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/projects'
  | '/skills'
  | '/insights'
  | '/contact';

export interface NavItem {
  label: string;
  path: RoutePath;
  sectionId: string;
}

export const BRAND = {
  name: 'ZAVYRON',
  tagline: 'INNOVATE • BUILD • SECURE',
  philosophy: 'Technology for a Better Tomorrow.',
  heroKicker: 'GLOBAL TECHNOLOGY & INNOVATION',
  heroHeading: 'INNOVATE BEYOND BOUNDARIES.',
  heroDescription:
    'Empowering a smarter, safer and more connected world through technology, creativity and digital innovation.',
  aboutTitle: 'Building a Smarter Digital Future.',
  aboutImage: '/src/assets/images/about_tech_architecture_1795874087480.jpg',
  copyright: `© ${new Date().getFullYear()} ZAVYRON. All rights reserved.`,
  focusAreas: [
    'Artificial Intelligence & Machine Learning',
    'Cyber Security',
    'Web Development',
    'Cloud Computing',
    'IT Solutions',
    'Software Engineering',
    'Digital Innovation',
  ],
  aboutSections: {
    whoWeAre:
      'ZAVYRON is a forward-focused technology brand dedicated to advancing modern software engineering, artificial intelligence exploration, defensive cybersecurity education, and resilient cloud architecture. Every initiative is grounded in practical problem-solving and clean engineering discipline.',
    vision:
      'To contribute to a globally connected digital ecosystem where intelligent software and dependable security are accessible, transparent, and designed for lasting human benefit.',
    mission:
      'To explore, engineer, and share modern web platforms, practical AI workflows, cloud-ready systems, and ethical cybersecurity knowledge that help organizations and learners build with confidence.',
    values: [
      {
        title: 'Innovation',
        description:
          'Approaching complex technical challenges with curiosity, modern architectures, and purposeful experimentation.',
      },
      {
        title: 'Security',
        description:
          'Embedding defensive thinking, privacy awareness, and ethical security practices into every layer of software.',
      },
      {
        title: 'Creativity',
        description:
          'Combining analytical precision with thoughtful user experience and clarity in visual communication.',
      },
      {
        title: 'Excellence',
        description:
          'Maintaining readable codebases, reliable performance, and high accessibility standards across every deliverable.',
      },
      {
        title: 'Continuous Learning',
        description:
          'Staying adaptable in an evolving technology landscape through disciplined study, hands-on labs, and shared insights.',
      },
    ],
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/', sectionId: 'home-hero' },
  { label: 'About', path: '/about', sectionId: 'about-section' },
  { label: 'Services', path: '/services', sectionId: 'services-section' },
  { label: 'Projects', path: '/projects', sectionId: 'projects-section' },
  { label: 'Skills', path: '/skills', sectionId: 'skills-section' },
  { label: 'Insights', path: '/insights', sectionId: 'insights-section' },
  { label: 'Contact', path: '/contact', sectionId: 'contact-section' },
];

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    title: 'ZAVYRON — Innovate • Build • Secure | Global Technology Portfolio',
    description:
      'Empowering a smarter, safer and more connected world through AI, Cyber Security, Web Development, Cloud Computing, and IT Solutions.',
  },
  '/about': {
    title: 'About ZAVYRON — Building a Smarter Digital Future',
    description:
      'Discover ZAVYRON’s vision, mission, philosophy, and core values across software engineering, AI, and defensive security.',
  },
  '/services': {
    title: 'Services — ZAVYRON Technology Solutions',
    description:
      'Explore ZAVYRON capabilities across AI & Machine Learning, Ethical Cyber Security Education, Web Development, Cloud Computing, and IT Solutions.',
  },
  '/projects': {
    title: 'Projects — ZAVYRON Sample Technology Showcase',
    description:
      'Browse ZAVYRON sample concept projects spanning Web Development, AI & Machine Learning, Cyber Security, and Software Engineering.',
  },
  '/skills': {
    title: 'Skills & Labs — ZAVYRON Technical Capabilities',
    description:
      'Review ZAVYRON technical skill areas and interactive educational AI Lab and Cyber Lab demonstrations.',
  },
  '/insights': {
    title: 'Insights — ZAVYRON Technology & Security Articles',
    description:
      'Read example technology articles covering Artificial Intelligence, Cyber Security, Web Development, Cloud Computing, and Technology News.',
  },
  '/contact': {
    title: 'Contact ZAVYRON — Let’s Build Something Extraordinary',
    description:
      'Connect with ZAVYRON for software engineering, web architecture, cloud solutions, and technology collaboration.',
  },
};
