export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type ProjectCategory =
  | "Smart Public Infrastructure"
  | "Digital Advertising"
  | "Urban Development"
  | "Solar Solutions"
  | "Waste Management"
  | "Urban Beautification"
  | "Infrastructure Design";

export type ProjectStatus = "Concept" | "Proposed" | "Ongoing" | "Completed";

export interface Service {
  id: string;
  number: string;
  title: string;
  short: string;
  headline: string;
  description: string[];
  items: string[];
  image: SiteImage;
  secondaryImage?: SiteImage;
  category: ProjectCategory;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  summary: string;
  details: string;
  features: string[];
  image: SiteImage;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  focus: string[];
  image: SiteImage;
}

export interface CoreValue {
  title: string;
  description: string;
}
