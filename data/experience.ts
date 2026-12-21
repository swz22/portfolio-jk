import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: 'dfw-airport',
    company: 'DFW Airport',
    logo: '/companies/dfw-mark.svg',
    logoBg: '#FFFFFF',
    role: 'Senior Full-Stack Engineer',
    type: 'full-time',
    duration: {
      start: new Date(2026, 10, 1), // November 2026
      end: 'present',
    },
    location: 'DFW Airport, TX',
    description: [],
    achievements: [],
    technologies: [],
    projects: [],
  },
  {
    id: 'independent-ai-developer',
    company: 'Independent',
    logo: '',
    monogram: 'JK',
    role: 'AI Application Developer',
    duration: {
      start: new Date(2025, 11, 1), // December 2025
      end: new Date(2026, 9, 31), // October 2026
    },
    location: 'Dallas, TX',
    description: [
      'Shipped production AI applications end-to-end in TypeScript, React, Next.js, Node.js, and PostgreSQL: LLM integration, token-streaming interfaces, real-time collaboration, and multi-tenant data isolation with row-level security',
      'Built in an agentic workflow with Claude Code and Cursor: scoped work in plan mode, encoded project conventions in checked-in CLAUDE.md rules, delegated implementation to task-scoped subagents, and hand-reviewed every diff before merge',
    ],
    achievements: [],
    technologies: [
      { name: 'TypeScript', icon: '📘', color: '#3178C6', proficiency: 88 },
      { name: 'React', icon: '⚛️', color: '#61DAFB', proficiency: 90 },
      { name: 'Next.js', icon: '▲', color: '#FFFFFF', proficiency: 88 },
      { name: 'Node.js', icon: '🟢', color: '#339933', proficiency: 88 },
      { name: 'PostgreSQL', icon: '🐘', color: '#4169E1', proficiency: 82 },
      { name: 'Claude Code', icon: '✴️', color: '#D97757', proficiency: 95 },
      { name: 'Cursor', icon: '⌨️', color: '#4169E1', proficiency: 88 },
      { name: 'Codex', icon: 'openai', color: '#FFFFFF', proficiency: 85 },
    ],
    projects: [],
  },
  {
    id: 'samsung-data-analyst',
    company: 'Samsung Electronics America',
    logo: '/companies/samsung.svg',
    logoBg: '#1428A0',
    role: 'Data Analyst II',
    type: 'full-time',
    duration: {
      start: new Date(2024, 7, 1), // August 2024
      end: new Date(2025, 10, 30), // November 2025
    },
    location: 'Plano, TX',
    description: [
      'Developed and maintained internal data-driven tools and reporting systems supporting enterprise workflows across engineering, operations, and service teams',
      'Built scalable data pipelines and automated workflows integrating enterprise systems (GCIC, NERP, SAP-backed services) to support operational and financial reporting',
      'Designed and implemented standardized data models and reporting logic, improving data consistency and reducing discrepancies across teams by 30%',
      'Collaborated cross-functionally with engineers, product managers, and business stakeholders to translate requirements into reliable, production-ready data solutions',
      'Optimized query performance and data retrieval processes to support near-real-time insights and decision-making at scale',
      'Supported modernization efforts by replacing manual, error-prone processes with automated, system-driven solutions',
    ],
    achievements: [
      {
        icon: '📊',
        title: 'Data Pipeline Architecture',
        description:
          'Built scalable data pipelines integrating enterprise systems for operational and financial reporting',
        impact: 'Enabled near-real-time insights at scale',
      },
      {
        icon: '🔧',
        title: 'Data Standardization',
        description:
          'Designed and implemented standardized data models and reporting logic',
        impact: '30% reduction in data discrepancies across teams',
      },
      {
        icon: '⚡',
        title: 'Process Automation',
        description:
          'Replaced manual, error-prone processes with automated, system-driven solutions',
        impact: 'Improved data consistency and operational efficiency',
      },
    ],
    technologies: [
      { name: 'SQL', icon: '🗄️', color: '#336791', proficiency: 90 },
      { name: 'Power BI', icon: '📊', color: '#F2C811', proficiency: 85 },
      { name: 'SAP', icon: '💼', color: '#0FAAFF', proficiency: 85 },
      { name: 'Tableau', icon: '📈', color: '#E97627', proficiency: 80 },
      { name: 'GCIC', icon: '🔧', color: '#4B5563', proficiency: 88 },
      { name: 'GSPN', icon: '🌐', color: '#6366F1', proficiency: 85 },
      { name: 'Superset', icon: '📊', color: '#20A6C9', proficiency: 78 },
    ],
    projects: [],
  },
  {
    id: 'samsung-project-manager',
    company: 'Samsung Electronics America',
    logo: '/companies/samsung.svg',
    logoBg: '#1428A0',
    role: 'Project Manager',
    type: 'full-time',
    duration: {
      start: new Date(2024, 0, 1), // January 2024
      end: new Date(2024, 7, 31), // August 2024
    },
    location: 'Plano, TX',
    description: [
      "Directed cross-functional initiatives with engineering, service, and partner teams to improve Samsung's device repair ecosystem, reducing downtime by 20% and improving service center efficiency",
      'Oversaw improvements to software systems integral to device repair operations (GCIC/GSPN), minimizing critical errors and enhancing customer service metrics',
      'Defined success metrics and launched a KPI dashboard—tracking turnaround time, defect rates, and customer satisfaction—adopted by 50+ service centers nationwide',
      'Developed scalable digital repair solutions for Samsung.com, increasing self-service adoption by 15%',
    ],
    achievements: [
      {
        icon: '⚡',
        title: 'Service Efficiency Optimization',
        description:
          'Led initiatives reducing device repair ecosystem downtime',
        impact: '20% reduction in downtime, improved service center efficiency',
      },
      {
        icon: '📊',
        title: 'KPI Dashboard Launch',
        description: 'Implemented comprehensive metrics tracking system',
        impact: 'Adopted by 50+ service centers nationwide',
      },
      {
        icon: '🚀',
        title: 'Digital Solutions Development',
        description:
          'Created scalable self-service repair solutions for Samsung.com',
        impact: '15% increase in self-service adoption',
      },
    ],
    technologies: [
      { name: 'SAP', icon: '💼', color: '#0FAAFF', proficiency: 90 },
      { name: 'GCIC', icon: '🔧', color: '#4B5563', proficiency: 88 },
      { name: 'GSPN', icon: '🌐', color: '#6366F1', proficiency: 85 },
      { name: 'JIRA', icon: '📋', color: '#0052CC', proficiency: 85 },
      { name: 'Agile', icon: '🔄', color: '#41B883', proficiency: 92 },
      { name: 'Scrum', icon: '🏃', color: '#509EE3', proficiency: 90 },
    ],
    projects: [],
  },
  {
    id: 'fresh-k-market',
    company: 'Fresh K Market',
    logo: '',
    monogram: 'FK',
    role: 'Lead Software Engineer',
    type: 'full-time',
    duration: {
      start: new Date(2022, 10, 1), // November 2022
      end: new Date(2023, 11, 31), // December 2023
    },
    location: 'Carrollton, TX',
    description: [
      "Designed, built, and maintained the company's public-facing website using modern web technologies, improving performance, accessibility, and user experience",
      'Led frontend architecture decisions and implemented UI improvements that increased site traffic by 25% through improved SEO and page performance',
      'Built internal web-based tools and dashboards to surface POS data, identify discrepancies, and support operational decision-making, replacing manual spreadsheet-based processes',
      'Automated and optimized POS and internal workflows through custom scripts and system integrations, reducing transaction errors by 30% and saving 20+ labor hours per week',
      'Managed infrastructure, security, and system reliability while remaining hands-on with application-level development and technical troubleshooting',
    ],
    achievements: [
      {
        icon: '🌐',
        title: 'Website Traffic Growth',
        description: 'Led frontend architecture and SEO improvements',
        impact: '25% increase in site traffic',
      },
      {
        icon: '🛠️',
        title: 'Internal Tools Development',
        description:
          'Built web-based tools and dashboards for POS data analysis',
        impact: 'Replaced manual spreadsheet-based processes',
      },
      {
        icon: '⚡',
        title: 'Workflow Automation',
        description:
          'Automated POS and internal workflows through custom scripts',
        impact: '30% reduction in errors, 20+ hours saved weekly',
      },
    ],
    technologies: [
      { name: 'JavaScript', icon: '🟨', color: '#F7DF1E', proficiency: 95 },
      { name: 'HTML/CSS', icon: '🎨', color: '#E34C26', proficiency: 95 },
      { name: 'Node.js', icon: '🟢', color: '#339933', proficiency: 88 },
    ],
    projects: [],
  },
  {
    id: 'bitwise-industries',
    company: 'Bitwise Industries',
    logo: '/companies/bitwise.jpg',
    logoBg: '#FFFFFF',
    role: 'Full-Stack Developer',
    type: 'full-time',
    duration: {
      start: new Date(2019, 0, 1), // January 2019
      end: new Date(2022, 10, 30), // November 2022
    },
    location: 'Remote',
    description: [
      'Designed, built, and deployed full-stack web applications for enterprise and public-sector clients using JavaScript, React, Node.js, Express, and SQL/NoSQL databases, with a focus on scalability and long-term maintainability',
      'Led development of key application features end-to-end, including frontend architecture, backend API design, database modeling, and production deployment',
      'Improved application performance by 20-40% through code refactoring, query optimization, and strategic caching, resulting in faster load times and improved user experience',
      'Integrated third-party APIs and internal services to support complex business workflows and data-driven functionality',
      'Collaborated within Agile teams to plan sprints, estimate work, and deliver features on schedule while maintaining high code quality',
      'Mentored junior developers through code reviews, pair programming, and technical guidance, contributing to improved team velocity and code consistency',
    ],
    achievements: [
      {
        icon: '🚀',
        title: 'Full-Stack Application Development',
        description:
          'Built and deployed scalable web applications for enterprise and public-sector clients',
        impact: 'Delivered maintainable solutions across multiple industries',
      },
      {
        icon: '⚡',
        title: 'Performance Optimization',
        description:
          'Refactored code and optimized queries across multiple applications',
        impact: 'Achieved 20-40% performance improvements',
      },
      {
        icon: '👥',
        title: 'Team Leadership',
        description: 'Mentored junior developers and improved team processes',
        impact: 'Increased team velocity and code consistency',
      },
    ],
    technologies: [
      { name: 'JavaScript', icon: '🟨', color: '#F7DF1E', proficiency: 95 },
      { name: 'React', icon: '⚛️', color: '#61DAFB', proficiency: 92 },
      { name: 'Angular', icon: '🅰️', color: '#DD0031', proficiency: 88 },
      { name: 'Redux', icon: '🔄', color: '#764ABC', proficiency: 85 },
      { name: 'Node.js', icon: '🟢', color: '#339933', proficiency: 90 },
      { name: 'Express.js', icon: '⚡', color: '#000000', proficiency: 88 },
      { name: 'PostgreSQL', icon: '🐘', color: '#4169E1', proficiency: 85 },
      { name: 'MongoDB', icon: '🍃', color: '#47A248', proficiency: 85 },
      { name: 'GraphQL', icon: '◈', color: '#E10098', proficiency: 82 },
      { name: 'Docker', icon: '🐳', color: '#2496ED', proficiency: 80 },
      { name: 'Git', icon: '📦', color: '#F05032', proficiency: 92 },
    ],
    projects: [],
  },
];
