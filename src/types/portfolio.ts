export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type SocialPlatform = "whatsapp" | "instagram" | "x" | "facebook";

export type SocialMediaLink = {
  platform: SocialPlatform;
  label: string;
  href: string;
};

export type Skill = {
  name: string;
  category: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

export type ContactInfo = {
  timezone: string;
  responseTime: string;
  highlights: string[];
};

export type Service = {
  title: string;
  description: string;
};

export type ValueProposition = {
  title: string;
  description: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ProcessInfo = {
  intro: string;
  steps: ProcessStep[];
};

export type PortfolioData = {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  about: string[];
  valueProposition: ValueProposition;
  navLinks: NavLink[];
  socialLinks: SocialLink[];
  socialMedia: SocialMediaLink[];
  skills: Skill[];
  services: Service[];
  process: ProcessInfo;
  projects: Project[];
  experience: Experience[];
  stats: Stat[];
  contact: ContactInfo;
};
