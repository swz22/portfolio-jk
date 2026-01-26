import { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: 'samsung-data-analyst',
    company: 'Samsung Electronics America',
    logo: '/companies/samsung-logo.png',
    role: 'Data Analyst II',
    type: 'full-time',
    duration: {
      start: new Date(2024, 7, 1), // August = month 7 (0-indexed)
      end: new Date(2025, 10, 30), // November = month 10 (0-indexed)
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
        title: 'Data Pipeline Automation',
        description:
          'Built scalable pipelines integrating GCIC, NERP, and SAP systems',
        impact: 'Enabled near-real-time reporting and decision-making',
      },
      {
        icon: '🔧',
        title: 'Data Standardization',
        description: 'Implemented standardized models improving consistency',
        impact: '30% reduction in data discrepancies across teams',
      },
      {
        icon: '⚡',
        title: 'System Modernization',
        description: 'Replaced manual processes with automated solutions',
        impact: 'Reduced errors and improved operational efficiency',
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
    logo: '/companies/samsung-logo.png',
    role: 'Project Manager',
    type: 'full-time',
    duration: {
      start: new Date(2024, 0, 1), // January = month 0 (0-indexed)
      end: new Date(2024, 7, 31), // August = month 7 (0-indexed)
    },
    location: 'Plano, TX',
    description: [
      "Directed cross-functional initiatives with engineering, service, and partner teams to improve Samsung's device repair ecosystem, reducing downtime by 20% and improving service center efficiency",
      'Oversaw improvements to software systems integral to device repair operations (GCIC/GSPN), minimizing critical errors and enhancing customer service metrics',
      'Defined success metrics and launched a KPI dashboard tracking turnaround time, defect rates, and customer satisfaction, adopted by 50+ service centers nationwide',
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
    logo: '/companies/fresh-k-market-logo.png',
    role: 'Lead Software Engineer',
    type: 'full-time',
    duration: {
      start: new Date(2022, 10, 1), // November = month 10 (0-indexed)
      end: new Date(2023, 11, 31), // December = month 11 (0-indexed)
    },
    location: 'Carrollton, TX',
    description: [
      "Designed, built, and maintained the company's public-facing website using modern HTML, CSS, and JavaScript, improving performance, accessibility, and user experience",
      'Led frontend architecture decisions and implemented UI improvements that increased site traffic by 25% through better SEO and page performance',
      'Owned full lifecycle of web features from requirements and design through deployment and ongoing maintenance',
      'Automated and optimized POS and internal workflows through custom scripts and system integrations, reducing transaction errors by 30% and saving 20+ labor hours per week',
      'Managed infrastructure, security, and system reliability while remaining hands-on with application-level development and technical troubleshooting',
    ],
    achievements: [
      {
        icon: '⚡',
        title: 'Website Development & Optimization',
        description:
          'Built and optimized public-facing website with modern web technologies',
        impact:
          '25% increase in site traffic through improved performance and SEO',
      },
      {
        icon: '🔧',
        title: 'Workflow Automation',
        description: 'Automated POS and internal workflows with custom scripts',
        impact: '30% reduction in errors, 20+ hours saved weekly',
      },
      {
        icon: '🛡️',
        title: 'System Reliability',
        description: 'Managed infrastructure, security, and system reliability',
        impact: 'Maintained high uptime while improving operational efficiency',
      },
    ],
    technologies: [
      { name: 'JavaScript', icon: '🟨', color: '#F7DF1E', proficiency: 92 },
      { name: 'HTML/CSS', icon: '🎨', color: '#E34C26', proficiency: 95 },
      { name: 'Node.js', icon: '🟢', color: '#339933', proficiency: 85 },
    ],
    projects: [],
  },
  {
    id: 'bitwise-industries',
    company: 'Bitwise Industries',
    logo: '/companies/bitwise-logo.png',
    role: 'Full Stack Developer',
    type: 'full-time',
    duration: {
      start: new Date(2019, 0, 1), // January = month 0 (0-indexed)
      end: new Date(2022, 10, 30), // November = month 10 (0-indexed)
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
        title: 'Performance Optimization',
        description:
          'Refactored code and optimized queries across multiple applications',
        impact: 'Achieved 20-40% performance improvements',
      },
      {
        icon: '💼',
        title: 'Enterprise Solutions',
        description:
          'Delivered production-ready applications for enterprise clients',
        impact: 'Built scalable systems supporting complex business workflows',
      },
      {
        icon: '👥',
        title: 'Team Leadership',
        description: 'Mentored junior developers and improved team processes',
        impact: 'Enhanced team velocity and code quality',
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
