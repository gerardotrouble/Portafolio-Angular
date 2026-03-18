export interface ContactLink {
  label: string;
  href: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  links: ProjectLink[];
  coverVariant: 'default' | 'alt' | 'alt-2';
  accentLabel?: string;
  meta?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  period: string;
  bullets: string[];
  techNote: string;
}

export interface EducationBlock {
  title: string;
  items: string[];
}

export interface HeroStats {
  value: string;
  label: string;
}
