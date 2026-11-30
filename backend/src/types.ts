import { z } from "zod";

export const RoleSchema = z.enum(["PM", "BA", "FE", "BE"]);
export type RoleType = z.infer<typeof RoleSchema>;

export const ProjectItemSchema = z.object({
  title: z.string(),
  role: z.string(),
  description: z.string(),
  techStack: z.array(z.string()),
  url: z.string().optional(),
});

export const ContactInfoSchema = z.object({
  email: z.string().email(),
  github: z.string().optional(),
  linkedin: z.string().optional(),
  portfolio: z.string().optional(),
});

export const TeamOverviewSchema = z.object({
  teamName: z.string(),
  slogan: z.string(),
  description: z.string(),
  foundedYear: z.number(),
  contactEmail: z.string().email(),
  githubUrl: z.string().optional(),
});

export const MemberSummarySchema = z.object({
  id: z.string(),
  name: z.string(),
  role: RoleSchema,
  roleTitle: z.string(),
  avatarUrl: z.string(),
  shortBio: z.string(),
  skills: z.array(z.string()),
});

export const MemberDetailSchema = MemberSummarySchema.extend({
  fullBio: z.string(),
  experienceYears: z.number(),
  projects: z.array(ProjectItemSchema),
  contacts: ContactInfoSchema,
});

export const SeedDataSchema = z.object({
  team: TeamOverviewSchema,
  members: z.array(MemberDetailSchema),
});

export type TeamOverview = z.infer<typeof TeamOverviewSchema>;
export type MemberSummary = z.infer<typeof MemberSummarySchema>;
export type MemberDetail = z.infer<typeof MemberDetailSchema>;
export type SeedData = z.infer<typeof SeedDataSchema>;
