export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  achievements: string[];
  tags: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
  color: string;
  iconName: 'Repeat' | 'ShieldCheck' | 'Undo2';
}

export interface Profile {
  name: string;
  title: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  leetcode: string;
  resume: string;
  summary: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
}