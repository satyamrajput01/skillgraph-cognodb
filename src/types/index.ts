// src/types/index.ts

export interface Student {
  id: string;
  name: string;
  university: string;
  branch: string;
  year: number;
  bio: string;
  avatarUrl?: string;
}

export interface StudentSkill {
  id: string;
  name: string;
  category: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  years: number;
  verified: boolean;
}

export interface StudentProject {
  id: string;
  name: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  role: string;
  contribution: string;
  technologies: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Programming' | 'Design' | 'Tools';
  description: string;
}

export interface Technology {
  id: string;
  name: string;
  category: string;
  description: string;
}

export interface JobRole {
  id: string;
  title: string;
  level: string;
  description: string;
  averageSalary: string;
  openPositions: number;
  requiredSkillsCount?: number;
  hiringCompaniesCount?: number;
}

export interface JobRoleDetail extends JobRole {
  requiredSkills: Array<{
    id: string;
    name: string;
    category: string;
    importance: 'High' | 'Medium' | 'Low';
    minimumLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  }>;
  hiringCompanies: Array<{
    id: string;
    name: string;
    industry: string;
    location: string;
    demand: string;
    openCount: number;
  }>;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  location: string;
  size: string;
  hiringStatus: string;
  hiringRoles?: Array<{
    roleId: string;
    title: string;
    demand: string;
    openCount: number;
  }>;
  totalRolesCount?: number;
}

export interface CompanyDetail extends Company {
  connectedRoles: Array<{
    roleId: string;
    title: string;
    level: string;
    demand: string;
    openCount: number;
  }>;
  requiredSkills: string[];
  matchedCandidatePool: Array<{
    studentId: string;
    studentName: string;
    university: string;
  }>;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  liveUrl?: string;
  githubUrl?: string;
  technologies: string[];
  skillsDeveloped: string[];
  contributors: Array<{
    studentId: string;
    name: string;
    role: string;
  }>;
}

export interface ProjectDetail extends Project {
  techStack: Array<{
    id: string;
    name: string;
    category: string;
    importance: 'Core' | 'Supporting' | 'Secondary';
    skills: string[];
  }>;
  allSkillsDeveloped: string[];
  studentContributors: Array<{
    studentId: string;
    name: string;
    university: string;
    role: string;
    contribution: string;
  }>;
}

export interface CareerRecommendation {
  id: string;
  title: string;
  level: string;
  description: string;
  averageSalary: string;
  openPositions: number;
  totalRequired: number;
  matchedCount: number;
  matchedSkillNames: string[];
  missingSkillNames: string[];
  topHiringCompanies: string[];
  matchPercentage: number;
}

export interface SkillGapItem {
  skillId: string;
  skillName: string;
  category: string;
  description: string;
  importance: 'High' | 'Medium' | 'Low';
  minimumLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  hasSkill: boolean;
  currentLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | null;
  years: number | null;
  verified: boolean;
  relatedSkills: Array<{
    id: string;
    name: string;
    category: string;
    strength: number;
    type: string;
  }>;
}

export interface SkillGapAnalysis {
  role: {
    id: string;
    title: string;
    level: string;
    description: string;
  };
  matchPercentage: number;
  totalRequired: number;
  ownedCount: number;
  skills: SkillGapItem[];
}

export interface StudentCompanyMatch {
  id: string;
  name: string;
  industry: string;
  location: string;
  size: string;
  hiringStatus: string;
  totalSkillPoints: number;
  matchingRoles: Array<{
    roleId: string;
    roleTitle: string;
    demand: string;
    matchedSkills: string[];
    matchedCount: number;
  }>;
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'Student' | 'Skill' | 'Project' | 'Technology' | 'JobRole' | 'Company';
  properties?: Record<string, any>;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
}

export interface GraphLink {
  source: string | GraphNode;
  target: string | GraphNode;
  type: 'HAS_SKILL' | 'WORKED_ON' | 'USES' | 'DEVELOPS' | 'REQUIRED_FOR' | 'HIRES_FOR' | 'RELATED_TO';
  properties?: Record<string, any>;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

export interface GlobalStats {
  totalStudents: number;
  totalSkills: number;
  totalProjects: number;
  totalTechnologies: number;
  totalJobRoles: number;
  totalCompanies: number;
  totalRelationships: number;
}

export interface DatabaseHealth {
  status: string;
  database: 'connected' | 'unavailable' | 'disconnected';
  engine: string;
  details: {
    isConfigured: boolean;
    isConnected: boolean;
    uri: string | null;
    username: string;
    error: string | null;
  };
}
