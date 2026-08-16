export interface ContactResponse {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  timestamp: number;
  dateString: string;
  read: boolean;
  syncedToGoogleSheets?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  percentage: string;
  percentageType: 'CGPA' | 'Percentage';
  scoreLabel: string;
  highlights: string[];
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: string;
    description?: string;
    icon?: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Data Science' | 'Competitive Programming' | 'Languages' | 'Academics';
  badgeColor: string;
  description: string;
  date?: string;
}

export interface PersonalityTraitItem {
  id: string;
  trait: string;
  tagline: string;
  description: string;
  bulletPoints: string[];
  icon: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  highlights: string[];
  features: string[];
  demoUrl?: string;
  githubUrl?: string;
  image?: string;
  featured: boolean;
}
