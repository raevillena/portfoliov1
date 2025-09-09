// TypeScript interfaces for portfolio data structure (shared with backend)
// Updated to fix export issues

import type { PersonalInfo } from './personal';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  category: 'web' | 'mobile' | 'desktop' | 'other';
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'other';
  proficiency: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  yearsOfExperience: number;
  icon?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  location: string;
  technologies: string[];
  achievements: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  achievements?: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  description?: string;
}

export interface Affiliation {
  id: string;
  organization: string;
  role: string;
  memberId?: string;
  status: string;
  description?: string;
}

export interface Conference {
  id: string;
  title: string;
  type: 'International' | 'National' | 'Regional';
  role: 'Presenter' | 'Participant' | 'Speaker' | 'Attendee';
  date: string;
  location: string;
  description?: string;
}

export interface Training {
  id: string;
  title: string;
  date: string;
  duration?: string;
  provider?: string;
  description?: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  affiliations: Affiliation[];
  conferences: Conference[];
  trainings: Training[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
  };
}
