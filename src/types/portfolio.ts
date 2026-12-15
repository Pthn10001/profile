export type SocialIconName = 'github' | 'linkedin' | 'facebook' | 'x' | 'globe' | 'message';

export interface SocialLink {
  label: string;
  url: string;
  icon: SocialIconName;
}

export interface ProfileData {
  fullName: string;
  brandLabel: string;
  role: string;
  tagline: string;
  about: string[];
  avatarUrl: string;
  location: string;
  availability: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  zaloUrl: string;
  facebookUrl: string;
  responseTime: string;
  socials: SocialLink[];
}

export interface SkillItem {
  name: string;
  level?: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  description: string;
  role: string;
  highlights: string[];
  tags: string[];
  thumbnailUrl: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
  year: number;
}

export interface ExperienceItem {
  id: string;
  type: 'work' | 'education';
  title: string;
  organization: string;
  period: string;
  achievements: string[];
}

export type ServiceIconName = 'globe' | 'wrench' | 'code';

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  pricingLabel: string;
  suitableFor: string[];
  deliverables: string[];
  techStack: string[];
  icon: ServiceIconName;
  featured: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type ToolStatus = 'sample' | 'custom' | 'available';

export interface ToolItem {
  id: string;
  name: string;
  summary: string;
  category: string;
  status: ToolStatus;
  features: string[];
  tags: string[];
  pricingLabel: string;
  demoUrl?: string;
}
