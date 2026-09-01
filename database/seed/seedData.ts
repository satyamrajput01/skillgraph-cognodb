// database/seed/seedData.ts
// Comprehensive realistic seed dataset for SkillGraph Career Knowledge Graph

export interface StudentData {
  id: string;
  name: string;
  university: string;
  branch: string;
  year: number;
  bio: string;
  avatarUrl: string;
}

export interface SkillData {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Programming' | 'Design' | 'Tools';
  description: string;
}

export interface ProjectData {
  id: string;
  name: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  liveUrl?: string;
  githubUrl?: string;
}

export interface TechnologyData {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface JobRoleData {
  id: string;
  title: string;
  level: string;
  description: string;
  averageSalary: string;
  openPositions: number;
}

export interface CompanyData {
  id: string;
  name: string;
  industry: string;
  location: string;
  size: string;
  hiringStatus: string;
}

export interface HasSkillRel {
  studentId: string;
  skillId: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  years: number;
  verified: boolean;
}

export interface WorkedOnRel {
  studentId: string;
  projectId: string;
  role: string;
  contribution: string;
}

export interface UsesTechRel {
  projectId: string;
  techId: string;
  importance: 'Core' | 'Supporting' | 'Secondary';
}

export interface DevelopsSkillRel {
  techId: string;
  skillId: string;
}

export interface RequiredForRel {
  skillId: string;
  roleId: string;
  importance: 'High' | 'Medium' | 'Low';
  minimumLevel: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface HiresForRel {
  roleId: string;
  companyId: string;
  demand: 'Very High' | 'High' | 'Moderate';
  openCount: number;
}

export interface RelatedToRel {
  skillId1: string;
  skillId2: string;
  strength: number; // 0.1 - 1.0
  type: string;
}

export const students: StudentData[] = [
  {
    id: 'STU001',
    name: 'Satyam Rajput',
    university: 'Malla Reddy University',
    branch: 'ARVR & Computer Science',
    year: 3,
    bio: 'Computer science & AR/VR enthusiast focused on modern full-stack web engineering, React architecture, and graph intelligence.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'STU002',
    name: 'Priya Sharma',
    university: 'IIT Hyderabad',
    branch: 'Computer Science and Engineering',
    year: 4,
    bio: 'Final year software engineering student passionate about distributed systems, backend APIs, Docker, and PostgreSQL databases.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'STU003',
    name: 'Aarav Patel',
    university: 'BITS Pilani',
    branch: 'Software Engineering',
    year: 3,
    bio: 'Full-stack builder with a knack for building rapid MVPs, Next.js applications, serverless backends, and responsive UX interfaces.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'STU004',
    name: 'Ananya Iyer',
    university: 'NIT Trichy',
    branch: 'Information Technology',
    year: 2,
    bio: 'Sophomore exploring modern UI/UX design systems, component state patterns, Tailwind CSS, and frontend performance optimization.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'STU005',
    name: 'Rohan Verma',
    university: 'Delhi Technological University (DTU)',
    branch: 'Computer Engineering',
    year: 4,
    bio: 'DevOps and cloud infrastructure enthusiast experienced with Docker, CI/CD pipelines, Kubernetes, microservices, and Node.js.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  }
];

export const skills: SkillData[] = [
  { id: 'SKILL001', name: 'HTML', category: 'Frontend', description: 'Semantic web markup, accessibility (a11y), and document structure.' },
  { id: 'SKILL002', name: 'CSS', category: 'Frontend', description: 'Modern styling, CSS Grid, Flexbox, transitions, and responsive layouts.' },
  { id: 'SKILL003', name: 'JavaScript', category: 'Programming', description: 'Core ECMAScript, event loop, asynchronous promises, and DOM manipulation.' },
  { id: 'SKILL004', name: 'TypeScript', category: 'Programming', description: 'Static type checking, interfaces, generics, and compile-time correctness.' },
  { id: 'SKILL005', name: 'React', category: 'Frontend', description: 'Component lifecycle, hooks, virtual DOM, context, and state management.' },
  { id: 'SKILL006', name: 'Node.js', category: 'Backend', description: 'Non-blocking I/O runtime, event-driven server architecture, and npm ecosystem.' },
  { id: 'SKILL007', name: 'Express.js', category: 'Backend', description: 'Fast, unopinionated web framework for routing and middleware handling.' },
  { id: 'SKILL008', name: 'Python', category: 'Programming', description: 'High-level multi-paradigm language for scripts, automation, and backend APIs.' },
  { id: 'SKILL009', name: 'Java', category: 'Programming', description: 'Object-oriented language for enterprise applications and distributed systems.' },
  { id: 'SKILL010', name: 'SQL', category: 'Database', description: 'Relational data modeling, table joins, transactions, and indexing.' },
  { id: 'SKILL011', name: 'Git', category: 'Tools', description: 'Distributed version control, branching strategies, and collaboration workflows.' },
  { id: 'SKILL012', name: 'REST APIs', category: 'Backend', description: 'RESTful architecture, HTTP status codes, headers, and payload serialization.' },
  { id: 'SKILL013', name: 'Docker', category: 'DevOps', description: 'Containerization of applications, multi-stage builds, and container registries.' },
  { id: 'SKILL014', name: 'UI/UX', category: 'Design', description: 'User-centered design principles, wireframing, typography hierarchy, and spacing.' },
  { id: 'SKILL015', name: 'Testing', category: 'Tools', description: 'Unit testing, integration testing, assertions, and test runners like Jest/Vitest.' },
  { id: 'SKILL016', name: 'Next.js', category: 'Frontend', description: 'Server-side rendering (SSR), static site generation (SSG), and React Server Components.' },
  { id: 'SKILL017', name: 'MongoDB', category: 'Database', description: 'Document-oriented NoSQL database with flexible BSON schemas and aggregation pipelines.' },
  { id: 'SKILL018', name: 'PostgreSQL', category: 'Database', description: 'Advanced open-source object-relational database system with robust ACID guarantees.' },
  { id: 'SKILL019', name: 'Tailwind CSS', category: 'Frontend', description: 'Utility-first CSS framework for rapid responsive component styling.' },
  { id: 'SKILL020', name: 'CI/CD', category: 'DevOps', description: 'Continuous integration and deployment automation with GitHub Actions.' }
];

export const projects: ProjectData[] = [
  {
    id: 'PROJ001',
    name: 'CampusPass',
    description: 'Smart campus authorization system providing dynamic encrypted QR verification for university gates, labs, and dorms.',
    difficulty: 'Intermediate',
  },
  {
    id: 'PROJ002',
    name: 'Page Pulse',
    description: 'Real-time web performance telemetry and error monitoring tool for frontend single-page applications.',
    difficulty: 'Advanced',
  },
  {
    id: 'PROJ003',
    name: 'SkillGraph',
    description: 'Interactive career knowledge graph that visualizes connections between student skills, projects, job roles, and companies.',
    difficulty: 'Advanced',
  },
  {
    id: 'PROJ004',
    name: 'E-Commerce Platform',
    description: 'Full-stack storefront with catalog search, inventory tracking, shopping cart persistence, and Stripe payment gateway.',
    difficulty: 'Advanced',
  },
  {
    id: 'PROJ005',
    name: 'Weather Dashboard',
    description: 'Responsive weather forecasting portal displaying 7-day predictive charts and interactive satellite radar maps.',
    difficulty: 'Beginner',
  },
  {
    id: 'PROJ006',
    name: 'Task Management App',
    description: 'Collaborative Kanban workflow board with real-time card transitions, subtask lists, and team permission controls.',
    difficulty: 'Intermediate',
  },
  {
    id: 'PROJ007',
    name: 'Smart QR Attendance',
    description: 'Classroom attendance tracker utilizing time-expiring rolling QR codes to prevent proxy student check-ins.',
    difficulty: 'Intermediate',
  },
  {
    id: 'PROJ008',
    name: 'Developer Portfolio Website',
    description: 'High-performance personal engineering portfolio featuring dark mode aesthetics, interactive project cards, and resume export.',
    difficulty: 'Beginner',
  }
];

export const technologies: TechnologyData[] = [
  { id: 'TECH001', name: 'React', category: 'Frontend', description: 'Declarative component-based UI library.' },
  { id: 'TECH002', name: 'TypeScript', category: 'Language', description: 'Typed superset of JavaScript.' },
  { id: 'TECH003', name: 'Node.js', category: 'Backend', description: 'V8 JavaScript runtime engine for backend servers.' },
  { id: 'TECH004', name: 'Express', category: 'Backend', description: 'Minimalist web server framework for Node.' },
  { id: 'TECH005', name: 'PostgreSQL', category: 'Database', description: 'Powerful ACID relational SQL database.' },
  { id: 'TECH006', name: 'MongoDB', category: 'Database', description: 'Document NoSQL database.' },
  { id: 'TECH007', name: 'Supabase', category: 'Backend as a Service', description: 'Open source Firebase alternative with Postgres.' },
  { id: 'TECH008', name: 'Docker', category: 'DevOps', description: 'Standardized container platform.' },
  { id: 'TECH009', name: 'Git', category: 'Version Control', description: 'Source code management tool.' },
  { id: 'TECH010', name: 'Figma', category: 'Design', description: 'Collaborative UI/UX wireframing and prototyping tool.' },
  { id: 'TECH011', name: 'Vite', category: 'Build Tool', description: 'Next generation fast frontend tooling.' },
  { id: 'TECH012', name: 'Next.js', category: 'Fullstack Framework', description: 'React framework for production web apps.' },
  { id: 'TECH013', name: 'Tailwind CSS', category: 'Styling', description: 'Atomic utility CSS engine.' },
  { id: 'TECH014', name: 'Jest', category: 'Testing', description: 'Delightful JavaScript test framework.' }
];

export const jobRoles: JobRoleData[] = [
  {
    id: 'ROLE001',
    title: 'Frontend Developer',
    level: 'Entry - Mid Level',
    description: 'Builds responsive, accessible, and fast web user interfaces with React, modern CSS, and state management.',
    averageSalary: '$85,000 - $120,000',
    openPositions: 42
  },
  {
    id: 'ROLE002',
    title: 'Backend Developer',
    level: 'Entry - Mid Level',
    description: 'Designs reliable RESTful microservices, handles authentication, writes database queries, and manages business logic.',
    averageSalary: '$95,000 - $135,000',
    openPositions: 38
  },
  {
    id: 'ROLE003',
    title: 'Full Stack Developer',
    level: 'Mid Level',
    description: 'Bridges frontend client applications with robust backend APIs, end-to-end testing, and database architecture.',
    averageSalary: '$105,000 - $145,000',
    openPositions: 55
  },
  {
    id: 'ROLE004',
    title: 'Software Engineer',
    level: 'Early Career',
    description: 'Solves complex computer science challenges, writes maintainable algorithmic code, and collaborates across engineering disciplines.',
    averageSalary: '$100,000 - $140,000',
    openPositions: 60
  },
  {
    id: 'ROLE005',
    title: 'UI Engineer',
    level: 'Entry - Mid Level',
    description: 'Focuses deeply on component design systems, micro-interactions, layout ergonomics, animations, and web accessibility.',
    averageSalary: '$90,000 - $125,000',
    openPositions: 24
  },
  {
    id: 'ROLE006',
    title: 'DevOps Engineer',
    level: 'Entry - Mid Level',
    description: 'Automates deployment pipelines, provisions containerized cloud infrastructure, and monitors application reliability.',
    averageSalary: '$110,000 - $150,000',
    openPositions: 31
  },
  {
    id: 'ROLE007',
    title: 'React Developer',
    level: 'Entry - Mid Level',
    description: 'Specializes in high-performance React architectures, Next.js server components, client state caching, and design systems.',
    averageSalary: '$92,000 - $130,000',
    openPositions: 47
  },
  {
    id: 'ROLE008',
    title: 'Web Developer',
    level: 'Entry Level',
    description: 'Crafts dynamic websites and web portals utilizing semantic HTML, clean CSS, responsive layouts, and JavaScript interactivity.',
    averageSalary: '$75,000 - $105,000',
    openPositions: 35
  }
];

export const companies: CompanyData[] = [
  {
    id: 'COMP001',
    name: 'Microsoft',
    industry: 'Enterprise Cloud & Software',
    location: 'Hyderabad & Bengaluru, India / Redmond, USA',
    size: '100,000+ employees',
    hiringStatus: 'Actively Hiring Early Career'
  },
  {
    id: 'COMP002',
    name: 'Google',
    industry: 'Internet & Cloud Technology',
    location: 'Bengaluru & Hyderabad, India / Mountain View, USA',
    size: '150,000+ employees',
    hiringStatus: 'Actively Hiring Software Engineers'
  },
  {
    id: 'COMP003',
    name: 'Razorpay',
    industry: 'Fintech & Payment Infrastructure',
    location: 'Bengaluru, India',
    size: '3,000+ employees',
    hiringStatus: 'Hiring Full-Stack & Backend Developers'
  },
  {
    id: 'COMP004',
    name: 'Swiggy',
    industry: 'Foodtech & Quick Commerce Logistics',
    location: 'Bengaluru, India',
    size: '5,000+ employees',
    hiringStatus: 'Hiring Frontend & React Specialists'
  },
  {
    id: 'COMP005',
    name: 'Zomato',
    industry: 'Food Delivery & Platform Tech',
    location: 'Gurugram, India',
    size: '4,000+ employees',
    hiringStatus: 'Hiring UI Engineers & Mobile Tech'
  },
  {
    id: 'COMP006',
    name: 'Deloitte',
    industry: 'Technology Consulting & Digital Transformation',
    location: 'Hyderabad & Mumbai, India',
    size: '300,000+ employees',
    hiringStatus: 'Hiring Graduate Developers'
  },
  {
    id: 'COMP007',
    name: 'TCS',
    industry: 'IT Services & Digital Solutions',
    location: 'Pan-India',
    size: '600,000+ employees',
    hiringStatus: 'Hiring Trainee Software Engineers'
  },
  {
    id: 'COMP008',
    name: 'Infosys',
    industry: 'Enterprise Engineering Services',
    location: 'Bengaluru & Pune, India',
    size: '300,000+ employees',
    hiringStatus: 'Hiring Associate Consultants'
  },
  {
    id: 'COMP009',
    name: 'Wexa AI',
    industry: 'AI & Graph Knowledge Intelligence',
    location: 'San Francisco, USA & Remote',
    size: '50 - 200 employees',
    hiringStatus: 'Hiring Graph Database & Full Stack Engineers'
  }
];

// Student Skills Relationships
export const studentSkills: HasSkillRel[] = [
  // Satyam Rajput (STU001) - Strong Frontend & Modern React Profile
  { studentId: 'STU001', skillId: 'SKILL001', level: 'Advanced', years: 2, verified: true }, // HTML
  { studentId: 'STU001', skillId: 'SKILL002', level: 'Advanced', years: 2, verified: true }, // CSS
  { studentId: 'STU001', skillId: 'SKILL003', level: 'Advanced', years: 2, verified: true }, // JavaScript
  { studentId: 'STU001', skillId: 'SKILL004', level: 'Intermediate', years: 1, verified: true }, // TypeScript
  { studentId: 'STU001', skillId: 'SKILL005', level: 'Advanced', years: 2, verified: true }, // React
  { studentId: 'STU001', skillId: 'SKILL006', level: 'Intermediate', years: 1, verified: true }, // Node.js
  { studentId: 'STU001', skillId: 'SKILL007', level: 'Intermediate', years: 1, verified: false }, // Express.js
  { studentId: 'STU001', skillId: 'SKILL011', level: 'Advanced', years: 2, verified: true }, // Git
  { studentId: 'STU001', skillId: 'SKILL012', level: 'Intermediate', years: 1, verified: true }, // REST APIs
  { studentId: 'STU001', skillId: 'SKILL014', level: 'Intermediate', years: 1, verified: false }, // UI/UX
  { studentId: 'STU001', skillId: 'SKILL019', level: 'Advanced', years: 2, verified: true }, // Tailwind CSS

  // Priya Sharma (STU002) - Strong Backend & DevOps Profile
  { studentId: 'STU002', skillId: 'SKILL003', level: 'Advanced', years: 3, verified: true }, // JavaScript
  { studentId: 'STU002', skillId: 'SKILL004', level: 'Advanced', years: 2, verified: true }, // TypeScript
  { studentId: 'STU002', skillId: 'SKILL006', level: 'Expert', years: 3, verified: true }, // Node.js
  { studentId: 'STU002', skillId: 'SKILL007', level: 'Advanced', years: 2, verified: true }, // Express.js
  { studentId: 'STU002', skillId: 'SKILL008', level: 'Advanced', years: 3, verified: true }, // Python
  { studentId: 'STU002', skillId: 'SKILL009', level: 'Intermediate', years: 2, verified: true }, // Java
  { studentId: 'STU002', skillId: 'SKILL010', level: 'Advanced', years: 3, verified: true }, // SQL
  { studentId: 'STU002', skillId: 'SKILL011', level: 'Advanced', years: 3, verified: true }, // Git
  { studentId: 'STU002', skillId: 'SKILL012', level: 'Expert', years: 3, verified: true }, // REST APIs
  { studentId: 'STU002', skillId: 'SKILL013', level: 'Advanced', years: 2, verified: true }, // Docker
  { studentId: 'STU002', skillId: 'SKILL015', level: 'Advanced', years: 2, verified: true }, // Testing
  { studentId: 'STU002', skillId: 'SKILL018', level: 'Advanced', years: 2, verified: true }, // PostgreSQL
  { studentId: 'STU002', skillId: 'SKILL020', level: 'Intermediate', years: 1, verified: true }, // CI/CD

  // Aarav Patel (STU003) - Versatile Full Stack & Next.js
  { studentId: 'STU003', skillId: 'SKILL001', level: 'Advanced', years: 2, verified: true },
  { studentId: 'STU003', skillId: 'SKILL002', level: 'Advanced', years: 2, verified: true },
  { studentId: 'STU003', skillId: 'SKILL003', level: 'Advanced', years: 2, verified: true },
  { studentId: 'STU003', skillId: 'SKILL004', level: 'Advanced', years: 2, verified: true },
  { studentId: 'STU003', skillId: 'SKILL005', level: 'Advanced', years: 2, verified: true },
  { studentId: 'STU003', skillId: 'SKILL006', level: 'Intermediate', years: 2, verified: true },
  { studentId: 'STU003', skillId: 'SKILL010', level: 'Intermediate', years: 1, verified: true },
  { studentId: 'STU003', skillId: 'SKILL011', level: 'Advanced', years: 2, verified: true },
  { studentId: 'STU003', skillId: 'SKILL012', level: 'Advanced', years: 2, verified: true },
  { studentId: 'STU003', skillId: 'SKILL016', level: 'Advanced', years: 2, verified: true }, // Next.js
  { studentId: 'STU003', skillId: 'SKILL017', level: 'Intermediate', years: 1, verified: true }, // MongoDB
  { studentId: 'STU003', skillId: 'SKILL019', level: 'Advanced', years: 2, verified: true },

  // Ananya Iyer (STU004) - UI/UX & Frontend Design Specialist
  { studentId: 'STU004', skillId: 'SKILL001', level: 'Advanced', years: 2, verified: true },
  { studentId: 'STU004', skillId: 'SKILL002', level: 'Expert', years: 2, verified: true },
  { studentId: 'STU004', skillId: 'SKILL003', level: 'Intermediate', years: 1, verified: true },
  { studentId: 'STU004', skillId: 'SKILL005', level: 'Intermediate', years: 1, verified: true },
  { studentId: 'STU004', skillId: 'SKILL011', level: 'Intermediate', years: 1, verified: true },
  { studentId: 'STU004', skillId: 'SKILL014', level: 'Expert', years: 2, verified: true }, // UI/UX
  { studentId: 'STU004', skillId: 'SKILL019', level: 'Expert', years: 2, verified: true },

  // Rohan Verma (STU005) - DevOps & Infrastructure Specialist
  { studentId: 'STU005', skillId: 'SKILL003', level: 'Intermediate', years: 2, verified: true },
  { studentId: 'STU005', skillId: 'SKILL006', level: 'Intermediate', years: 2, verified: true },
  { studentId: 'STU005', skillId: 'SKILL008', level: 'Advanced', years: 3, verified: true },
  { studentId: 'STU005', skillId: 'SKILL010', level: 'Intermediate', years: 2, verified: true },
  { studentId: 'STU005', skillId: 'SKILL011', level: 'Expert', years: 3, verified: true },
  { studentId: 'STU005', skillId: 'SKILL013', level: 'Expert', years: 3, verified: true }, // Docker
  { studentId: 'STU005', skillId: 'SKILL015', level: 'Intermediate', years: 1, verified: true },
  { studentId: 'STU005', skillId: 'SKILL018', level: 'Intermediate', years: 2, verified: true },
  { studentId: 'STU005', skillId: 'SKILL020', level: 'Expert', years: 3, verified: true } // CI/CD
];

// Student Worked On Project Relationships
export const studentProjects: WorkedOnRel[] = [
  { studentId: 'STU001', projectId: 'PROJ001', role: 'Frontend Lead', contribution: 'Designed dynamic QR code generator UI and state management in React.' },
  { studentId: 'STU001', projectId: 'PROJ002', role: 'Core Contributor', contribution: 'Built real-time telemetry charts and metrics dashboard with Tailwind.' },
  { studentId: 'STU001', projectId: 'PROJ003', role: 'Full Stack Creator', contribution: 'Implemented knowledge graph traversals, interactive canvas, and skill-gap UI.' },
  { studentId: 'STU001', projectId: 'PROJ008', role: 'Author', contribution: 'Created modern developer portfolio showcasing interactive case studies.' },

  { studentId: 'STU002', projectId: 'PROJ002', role: 'Backend Lead', contribution: 'Engineered high-throughput event ingestion API with Node.js and PostgreSQL.' },
  { studentId: 'STU002', projectId: 'PROJ004', role: 'Backend Architect', contribution: 'Architected relational SQL schemas and Stripe transaction processing.' },
  { studentId: 'STU002', projectId: 'PROJ007', role: 'API Developer', contribution: 'Engineered secure rolling token generator with Redis expiration.' },

  { studentId: 'STU003', projectId: 'PROJ003', role: 'Frontend Collaborator', contribution: 'Created career recommendation cards and multi-entity filters.' },
  { studentId: 'STU003', projectId: 'PROJ004', role: 'Full Stack Engineer', contribution: 'Integrated Next.js server actions and MongoDB catalog search.' },
  { studentId: 'STU003', projectId: 'PROJ006', role: 'Project Lead', contribution: 'Built drag-and-drop Kanban board with persistent optimistic UI updates.' },

  { studentId: 'STU004', projectId: 'PROJ001', role: 'UI/UX Designer', contribution: 'Designed mobile Figma wireframes and Tailwind accessibility theme.' },
  { studentId: 'STU004', projectId: 'PROJ005', role: 'Frontend Developer', contribution: 'Crafted animated weather status widgets and responsive layout.' },
  { studentId: 'STU004', projectId: 'PROJ006', role: 'Design System Lead', contribution: 'Created reusable design tokens and interactive micro-interactions.' },

  { studentId: 'STU005', projectId: 'PROJ002', role: 'DevOps Engineer', contribution: 'Containerized services with multi-stage Dockerfiles and GitHub CI/CD.' },
  { studentId: 'STU005', projectId: 'PROJ004', role: 'Infrastructure Lead', contribution: 'Set up automated database migrations and load balancer configs.' },
  { studentId: 'STU005', projectId: 'PROJ007', role: 'Deployment Engineer', contribution: 'Configured automated health checking and SSL certificate rotation.' }
];

// Project Uses Technology Relationships
export const projectTechs: UsesTechRel[] = [
  // CampusPass
  { projectId: 'PROJ001', techId: 'TECH001', importance: 'Core' }, // React
  { projectId: 'PROJ001', techId: 'TECH002', importance: 'Core' }, // TypeScript
  { projectId: 'PROJ001', techId: 'TECH007', importance: 'Core' }, // Supabase
  { projectId: 'PROJ001', techId: 'TECH013', importance: 'Supporting' }, // Tailwind

  // Page Pulse
  { projectId: 'PROJ002', techId: 'TECH001', importance: 'Core' }, // React
  { projectId: 'PROJ002', techId: 'TECH003', importance: 'Core' }, // Node.js
  { projectId: 'PROJ002', techId: 'TECH005', importance: 'Core' }, // PostgreSQL
  { projectId: 'PROJ002', techId: 'TECH008', importance: 'Supporting' }, // Docker
  { projectId: 'PROJ002', techId: 'TECH009', importance: 'Supporting' }, // Git

  // SkillGraph
  { projectId: 'PROJ003', techId: 'TECH001', importance: 'Core' }, // React
  { projectId: 'PROJ003', techId: 'TECH002', importance: 'Core' }, // TypeScript
  { projectId: 'PROJ003', techId: 'TECH003', importance: 'Core' }, // Node.js
  { projectId: 'PROJ003', techId: 'TECH004', importance: 'Core' }, // Express
  { projectId: 'PROJ003', techId: 'TECH011', importance: 'Supporting' }, // Vite
  { projectId: 'PROJ003', techId: 'TECH013', importance: 'Supporting' }, // Tailwind

  // E-Commerce Platform
  { projectId: 'PROJ004', techId: 'TECH012', importance: 'Core' }, // Next.js
  { projectId: 'PROJ004', techId: 'TECH002', importance: 'Core' }, // TypeScript
  { projectId: 'PROJ004', techId: 'TECH006', importance: 'Core' }, // MongoDB
  { projectId: 'PROJ004', techId: 'TECH008', importance: 'Supporting' }, // Docker

  // Weather Dashboard
  { projectId: 'PROJ005', techId: 'TECH001', importance: 'Core' }, // React
  { projectId: 'PROJ005', techId: 'TECH011', importance: 'Supporting' }, // Vite
  { projectId: 'PROJ005', techId: 'TECH013', importance: 'Core' }, // Tailwind

  // Task Management App
  { projectId: 'PROJ006', techId: 'TECH001', importance: 'Core' }, // React
  { projectId: 'PROJ006', techId: 'TECH002', importance: 'Core' }, // TypeScript
  { projectId: 'PROJ006', techId: 'TECH004', importance: 'Core' }, // Express
  { projectId: 'PROJ006', techId: 'TECH006', importance: 'Supporting' }, // MongoDB

  // Smart QR Attendance
  { projectId: 'PROJ007', techId: 'TECH001', importance: 'Core' }, // React
  { projectId: 'PROJ007', techId: 'TECH003', importance: 'Core' }, // Node.js
  { projectId: 'PROJ007', techId: 'TECH005', importance: 'Core' }, // PostgreSQL
  { projectId: 'PROJ007', techId: 'TECH008', importance: 'Supporting' }, // Docker

  // Developer Portfolio Website
  { projectId: 'PROJ008', techId: 'TECH001', importance: 'Core' }, // React
  { projectId: 'PROJ008', techId: 'TECH002', importance: 'Core' }, // TypeScript
  { projectId: 'PROJ008', techId: 'TECH013', importance: 'Core' } // Tailwind
];

// Technology Develops Skill Relationships
export const techDevelopsSkill: DevelopsSkillRel[] = [
  { techId: 'TECH001', skillId: 'SKILL005' }, // React -> React Skill
  { techId: 'TECH001', skillId: 'SKILL003' }, // React -> JavaScript
  { techId: 'TECH002', skillId: 'SKILL004' }, // TypeScript -> TypeScript
  { techId: 'TECH002', skillId: 'SKILL003' }, // TypeScript -> JavaScript
  { techId: 'TECH003', skillId: 'SKILL006' }, // Node.js -> Node.js
  { techId: 'TECH003', skillId: 'SKILL012' }, // Node.js -> REST APIs
  { techId: 'TECH004', skillId: 'SKILL007' }, // Express -> Express.js
  { techId: 'TECH004', skillId: 'SKILL012' }, // Express -> REST APIs
  { techId: 'TECH005', skillId: 'SKILL010' }, // PostgreSQL -> SQL
  { techId: 'TECH005', skillId: 'SKILL018' }, // PostgreSQL -> PostgreSQL
  { techId: 'TECH006', skillId: 'SKILL017' }, // MongoDB -> MongoDB
  { techId: 'TECH007', skillId: 'SKILL010' }, // Supabase -> SQL
  { techId: 'TECH007', skillId: 'SKILL018' }, // Supabase -> PostgreSQL
  { techId: 'TECH008', skillId: 'SKILL013' }, // Docker -> Docker
  { techId: 'TECH008', skillId: 'SKILL020' }, // Docker -> CI/CD
  { techId: 'TECH009', skillId: 'SKILL011' }, // Git -> Git
  { techId: 'TECH010', skillId: 'SKILL014' }, // Figma -> UI/UX
  { techId: 'TECH012', skillId: 'SKILL016' }, // Next.js -> Next.js
  { techId: 'TECH012', skillId: 'SKILL005' }, // Next.js -> React
  { techId: 'TECH013', skillId: 'SKILL002' }, // Tailwind -> CSS
  { techId: 'TECH013', skillId: 'SKILL019' }, // Tailwind -> Tailwind CSS
  { techId: 'TECH014', skillId: 'SKILL015' }  // Jest -> Testing
];

// Skill Required For Job Role Relationships
export const skillRequiredForRole: RequiredForRel[] = [
  // ROLE001: Frontend Developer
  { skillId: 'SKILL001', roleId: 'ROLE001', importance: 'High', minimumLevel: 'Advanced' }, // HTML
  { skillId: 'SKILL002', roleId: 'ROLE001', importance: 'High', minimumLevel: 'Advanced' }, // CSS
  { skillId: 'SKILL003', roleId: 'ROLE001', importance: 'High', minimumLevel: 'Advanced' }, // JavaScript
  { skillId: 'SKILL004', roleId: 'ROLE001', importance: 'High', minimumLevel: 'Intermediate' }, // TypeScript
  { skillId: 'SKILL005', roleId: 'ROLE001', importance: 'High', minimumLevel: 'Advanced' }, // React
  { skillId: 'SKILL011', roleId: 'ROLE001', importance: 'High', minimumLevel: 'Intermediate' }, // Git
  { skillId: 'SKILL012', roleId: 'ROLE001', importance: 'Medium', minimumLevel: 'Intermediate' }, // REST APIs
  { skillId: 'SKILL014', roleId: 'ROLE001', importance: 'Medium', minimumLevel: 'Beginner' }, // UI/UX
  { skillId: 'SKILL015', roleId: 'ROLE001', importance: 'Medium', minimumLevel: 'Beginner' }, // Testing
  { skillId: 'SKILL019', roleId: 'ROLE001', importance: 'Medium', minimumLevel: 'Intermediate' }, // Tailwind CSS

  // ROLE002: Backend Developer
  { skillId: 'SKILL003', roleId: 'ROLE002', importance: 'High', minimumLevel: 'Advanced' }, // JavaScript
  { skillId: 'SKILL004', roleId: 'ROLE002', importance: 'High', minimumLevel: 'Intermediate' }, // TypeScript
  { skillId: 'SKILL006', roleId: 'ROLE002', importance: 'High', minimumLevel: 'Advanced' }, // Node.js
  { skillId: 'SKILL007', roleId: 'ROLE002', importance: 'High', minimumLevel: 'Advanced' }, // Express.js
  { skillId: 'SKILL010', roleId: 'ROLE002', importance: 'High', minimumLevel: 'Advanced' }, // SQL
  { skillId: 'SKILL011', roleId: 'ROLE002', importance: 'High', minimumLevel: 'Intermediate' }, // Git
  { skillId: 'SKILL012', roleId: 'ROLE002', importance: 'High', minimumLevel: 'Advanced' }, // REST APIs
  { skillId: 'SKILL013', roleId: 'ROLE002', importance: 'Medium', minimumLevel: 'Intermediate' }, // Docker
  { skillId: 'SKILL015', roleId: 'ROLE002', importance: 'Medium', minimumLevel: 'Intermediate' }, // Testing
  { skillId: 'SKILL018', roleId: 'ROLE002', importance: 'High', minimumLevel: 'Intermediate' }, // PostgreSQL

  // ROLE003: Full Stack Developer
  { skillId: 'SKILL001', roleId: 'ROLE003', importance: 'High', minimumLevel: 'Intermediate' }, // HTML
  { skillId: 'SKILL002', roleId: 'ROLE003', importance: 'High', minimumLevel: 'Intermediate' }, // CSS
  { skillId: 'SKILL003', roleId: 'ROLE003', importance: 'High', minimumLevel: 'Advanced' }, // JavaScript
  { skillId: 'SKILL004', roleId: 'ROLE003', importance: 'High', minimumLevel: 'Advanced' }, // TypeScript
  { skillId: 'SKILL005', roleId: 'ROLE003', importance: 'High', minimumLevel: 'Advanced' }, // React
  { skillId: 'SKILL006', roleId: 'ROLE003', importance: 'High', minimumLevel: 'Advanced' }, // Node.js
  { skillId: 'SKILL010', roleId: 'ROLE003', importance: 'High', minimumLevel: 'Intermediate' }, // SQL
  { skillId: 'SKILL011', roleId: 'ROLE003', importance: 'High', minimumLevel: 'Intermediate' }, // Git
  { skillId: 'SKILL012', roleId: 'ROLE003', importance: 'High', minimumLevel: 'Advanced' }, // REST APIs
  { skillId: 'SKILL013', roleId: 'ROLE003', importance: 'Medium', minimumLevel: 'Beginner' }, // Docker
  { skillId: 'SKILL018', roleId: 'ROLE003', importance: 'Medium', minimumLevel: 'Intermediate' }, // PostgreSQL

  // ROLE004: Software Engineer
  { skillId: 'SKILL003', roleId: 'ROLE004', importance: 'High', minimumLevel: 'Advanced' }, // JavaScript
  { skillId: 'SKILL004', roleId: 'ROLE004', importance: 'High', minimumLevel: 'Intermediate' }, // TypeScript
  { skillId: 'SKILL008', roleId: 'ROLE004', importance: 'Medium', minimumLevel: 'Intermediate' }, // Python
  { skillId: 'SKILL009', roleId: 'ROLE004', importance: 'Medium', minimumLevel: 'Intermediate' }, // Java
  { skillId: 'SKILL010', roleId: 'ROLE004', importance: 'High', minimumLevel: 'Intermediate' }, // SQL
  { skillId: 'SKILL011', roleId: 'ROLE004', importance: 'High', minimumLevel: 'Advanced' }, // Git
  { skillId: 'SKILL012', roleId: 'ROLE004', importance: 'High', minimumLevel: 'Intermediate' }, // REST APIs
  { skillId: 'SKILL015', roleId: 'ROLE004', importance: 'High', minimumLevel: 'Intermediate' }, // Testing

  // ROLE005: UI Engineer
  { skillId: 'SKILL001', roleId: 'ROLE005', importance: 'High', minimumLevel: 'Advanced' }, // HTML
  { skillId: 'SKILL002', roleId: 'ROLE005', importance: 'High', minimumLevel: 'Advanced' }, // CSS
  { skillId: 'SKILL003', roleId: 'ROLE005', importance: 'High', minimumLevel: 'Advanced' }, // JavaScript
  { skillId: 'SKILL005', roleId: 'ROLE005', importance: 'High', minimumLevel: 'Advanced' }, // React
  { skillId: 'SKILL014', roleId: 'ROLE005', importance: 'High', minimumLevel: 'Advanced' }, // UI/UX
  { skillId: 'SKILL019', roleId: 'ROLE005', importance: 'High', minimumLevel: 'Advanced' }, // Tailwind CSS

  // ROLE006: DevOps Engineer
  { skillId: 'SKILL006', roleId: 'ROLE006', importance: 'Medium', minimumLevel: 'Intermediate' }, // Node.js
  { skillId: 'SKILL008', roleId: 'ROLE006', importance: 'High', minimumLevel: 'Advanced' }, // Python
  { skillId: 'SKILL010', roleId: 'ROLE006', importance: 'Medium', minimumLevel: 'Intermediate' }, // SQL
  { skillId: 'SKILL011', roleId: 'ROLE006', importance: 'High', minimumLevel: 'Advanced' }, // Git
  { skillId: 'SKILL013', roleId: 'ROLE006', importance: 'High', minimumLevel: 'Advanced' }, // Docker
  { skillId: 'SKILL020', roleId: 'ROLE006', importance: 'High', minimumLevel: 'Advanced' }, // CI/CD

  // ROLE007: React Developer
  { skillId: 'SKILL001', roleId: 'ROLE007', importance: 'High', minimumLevel: 'Advanced' }, // HTML
  { skillId: 'SKILL002', roleId: 'ROLE007', importance: 'High', minimumLevel: 'Advanced' }, // CSS
  { skillId: 'SKILL003', roleId: 'ROLE007', importance: 'High', minimumLevel: 'Advanced' }, // JavaScript
  { skillId: 'SKILL004', roleId: 'ROLE007', importance: 'High', minimumLevel: 'Advanced' }, // TypeScript
  { skillId: 'SKILL005', roleId: 'ROLE007', importance: 'High', minimumLevel: 'Advanced' }, // React
  { skillId: 'SKILL011', roleId: 'ROLE007', importance: 'High', minimumLevel: 'Intermediate' }, // Git
  { skillId: 'SKILL012', roleId: 'ROLE007', importance: 'Medium', minimumLevel: 'Intermediate' }, // REST APIs
  { skillId: 'SKILL016', roleId: 'ROLE007', importance: 'High', minimumLevel: 'Intermediate' }, // Next.js
  { skillId: 'SKILL019', roleId: 'ROLE007', importance: 'High', minimumLevel: 'Intermediate' }, // Tailwind CSS

  // ROLE008: Web Developer
  { skillId: 'SKILL001', roleId: 'ROLE008', importance: 'High', minimumLevel: 'Advanced' }, // HTML
  { skillId: 'SKILL002', roleId: 'ROLE008', importance: 'High', minimumLevel: 'Advanced' }, // CSS
  { skillId: 'SKILL003', roleId: 'ROLE008', importance: 'High', minimumLevel: 'Advanced' }, // JavaScript
  { skillId: 'SKILL005', roleId: 'ROLE008', importance: 'Medium', minimumLevel: 'Intermediate' }, // React
  { skillId: 'SKILL011', roleId: 'ROLE008', importance: 'High', minimumLevel: 'Beginner' }, // Git
  { skillId: 'SKILL019', roleId: 'ROLE008', importance: 'Medium', minimumLevel: 'Beginner' }  // Tailwind CSS
];

// Company Hires For Job Role Relationships
export const companyHiresForRole: HiresForRel[] = [
  // Microsoft
  { roleId: 'ROLE001', companyId: 'COMP001', demand: 'High', openCount: 12 },
  { roleId: 'ROLE002', companyId: 'COMP001', demand: 'Very High', openCount: 18 },
  { roleId: 'ROLE003', companyId: 'COMP001', demand: 'High', openCount: 15 },
  { roleId: 'ROLE004', companyId: 'COMP001', demand: 'Very High', openCount: 25 },
  { roleId: 'ROLE006', companyId: 'COMP001', demand: 'High', openCount: 8 },

  // Google
  { roleId: 'ROLE001', companyId: 'COMP002', demand: 'High', openCount: 10 },
  { roleId: 'ROLE002', companyId: 'COMP002', demand: 'Very High', openCount: 20 },
  { roleId: 'ROLE004', companyId: 'COMP002', demand: 'Very High', openCount: 30 },
  { roleId: 'ROLE005', companyId: 'COMP002', demand: 'High', openCount: 6 },
  { roleId: 'ROLE006', companyId: 'COMP002', demand: 'Very High', openCount: 12 },

  // Razorpay
  { roleId: 'ROLE001', companyId: 'COMP003', demand: 'High', openCount: 8 },
  { roleId: 'ROLE002', companyId: 'COMP003', demand: 'Very High', openCount: 14 },
  { roleId: 'ROLE003', companyId: 'COMP003', demand: 'Very High', openCount: 16 },
  { roleId: 'ROLE007', companyId: 'COMP003', demand: 'High', openCount: 7 },

  // Swiggy
  { roleId: 'ROLE001', companyId: 'COMP004', demand: 'Very High', openCount: 11 },
  { roleId: 'ROLE003', companyId: 'COMP004', demand: 'High', openCount: 9 },
  { roleId: 'ROLE005', companyId: 'COMP004', demand: 'High', openCount: 5 },
  { roleId: 'ROLE007', companyId: 'COMP004', demand: 'Very High', openCount: 12 },

  // Zomato
  { roleId: 'ROLE001', companyId: 'COMP005', demand: 'High', openCount: 9 },
  { roleId: 'ROLE005', companyId: 'COMP005', demand: 'Very High', openCount: 8 },
  { roleId: 'ROLE007', companyId: 'COMP005', demand: 'High', openCount: 10 },
  { roleId: 'ROLE008', companyId: 'COMP005', demand: 'Moderate', openCount: 6 },

  // Deloitte
  { roleId: 'ROLE003', companyId: 'COMP006', demand: 'High', openCount: 15 },
  { roleId: 'ROLE004', companyId: 'COMP006', demand: 'High', openCount: 20 },
  { roleId: 'ROLE006', companyId: 'COMP006', demand: 'Moderate', openCount: 7 },
  { roleId: 'ROLE008', companyId: 'COMP006', demand: 'High', openCount: 18 },

  // TCS
  { roleId: 'ROLE004', companyId: 'COMP007', demand: 'Very High', openCount: 50 },
  { roleId: 'ROLE008', companyId: 'COMP007', demand: 'Very High', openCount: 40 },
  { roleId: 'ROLE003', companyId: 'COMP007', demand: 'High', openCount: 30 },

  // Infosys
  { roleId: 'ROLE004', companyId: 'COMP008', demand: 'Very High', openCount: 45 },
  { roleId: 'ROLE008', companyId: 'COMP008', demand: 'Very High', openCount: 35 },
  { roleId: 'ROLE002', companyId: 'COMP008', demand: 'High', openCount: 25 },

  // Wexa AI
  { roleId: 'ROLE001', companyId: 'COMP009', demand: 'High', openCount: 4 },
  { roleId: 'ROLE002', companyId: 'COMP009', demand: 'Very High', openCount: 6 },
  { roleId: 'ROLE003', companyId: 'COMP009', demand: 'Very High', openCount: 8 },
  { roleId: 'ROLE004', companyId: 'COMP009', demand: 'High', openCount: 5 },
  { roleId: 'ROLE007', companyId: 'COMP009', demand: 'Very High', openCount: 6 }
];

// Skill Related To Skill Relationships (Enables Skill Neighborhood Traversal)
export const relatedSkills: RelatedToRel[] = [
  { skillId1: 'SKILL001', skillId2: 'SKILL002', strength: 0.95, type: 'Fundamental Web Pair' }, // HTML <-> CSS
  { skillId1: 'SKILL001', skillId2: 'SKILL003', strength: 0.90, type: 'Web Standard Stack' }, // HTML <-> JS
  { skillId1: 'SKILL002', skillId2: 'SKILL019', strength: 0.92, type: 'Styling Evolution' }, // CSS <-> Tailwind
  { skillId1: 'SKILL002', skillId2: 'SKILL014', strength: 0.85, type: 'Visual Design Interface' }, // CSS <-> UI/UX
  { skillId1: 'SKILL003', skillId2: 'SKILL004', strength: 0.95, type: 'Type Enhancement' }, // JS <-> TS
  { skillId1: 'SKILL003', skillId2: 'SKILL005', strength: 0.90, type: 'Core UI Framework' }, // JS <-> React
  { skillId1: 'SKILL003', skillId2: 'SKILL006', strength: 0.88, type: 'Full Stack JavaScript' }, // JS <-> Node.js
  { skillId1: 'SKILL004', skillId2: 'SKILL005', strength: 0.90, type: 'Typed Component Architecture' }, // TS <-> React
  { skillId1: 'SKILL005', skillId2: 'SKILL016', strength: 0.92, type: 'Framework Next Step' }, // React <-> Next.js
  { skillId1: 'SKILL005', skillId2: 'SKILL014', strength: 0.82, type: 'Component Ergonomics' }, // React <-> UI/UX
  { skillId1: 'SKILL006', skillId2: 'SKILL007', strength: 0.96, type: 'Web Server Layer' }, // Node <-> Express
  { skillId1: 'SKILL006', skillId2: 'SKILL012', strength: 0.90, type: 'API Development' }, // Node <-> REST
  { skillId1: 'SKILL007', skillId2: 'SKILL012', strength: 0.94, type: 'Route Handler Protocol' }, // Express <-> REST
  { skillId1: 'SKILL010', skillId2: 'SKILL018', strength: 0.95, type: 'Relational Implementation' }, // SQL <-> PostgreSQL
  { skillId1: 'SKILL013', skillId2: 'SKILL020', strength: 0.90, type: 'Cloud Deployment Pipeline' }, // Docker <-> CI/CD
  { skillId1: 'SKILL011', skillId2: 'SKILL020', strength: 0.88, type: 'Automated Git Trigger' }, // Git <-> CI/CD
  { skillId1: 'SKILL015', skillId2: 'SKILL004', strength: 0.80, type: 'Quality Assurance Testing' }  // Testing <-> TypeScript
];
