export type RoleType = "PM" | "BA" | "FE" | "BE";

export interface ProjectItem {
  title: string;
  role: string;
  description: string;
  techStack: string[];
  url?: string;
}

export interface ContactInfo {
  email: string;
  github?: string;
  linkedin?: string;
  portfolio?: string;
}

export interface TeamOverview {
  teamName: string;
  slogan: string;
  description: string;
  foundedYear: number;
  contactEmail: string;
  githubUrl?: string;
}

export interface MemberSummary {
  id: string;
  name: string;
  role: RoleType;
  roleTitle: string;
  avatarUrl: string;
  shortBio: string;
  skills: string[];
}

export interface MemberDetail extends MemberSummary {
  fullBio: string;
  experienceYears: number;
  projects: ProjectItem[];
  contacts: ContactInfo;
}
