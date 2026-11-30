import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { SeedDataSchema, type MemberDetail, type MemberSummary, type RoleType, type TeamOverview } from "./types.js";

export interface TeamRepository {
  getTeamOverview(): TeamOverview;
  listMembers(role?: RoleType): MemberSummary[];
  getMemberById(id: string): MemberDetail | null;
  close(): void;
}

export function createTeamDatabase(dbPath: string, seedFilePath: string): TeamRepository {
  if (dbPath !== ":memory:") {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS team_overview (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      team_name TEXT NOT NULL,
      slogan TEXT NOT NULL,
      description TEXT NOT NULL,
      founded_year INTEGER NOT NULL,
      contact_email TEXT NOT NULL,
      github_url TEXT
    );

    CREATE TABLE IF NOT EXISTS members (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL CHECK (role IN ('PM', 'BA', 'FE', 'BE')),
      role_title TEXT NOT NULL,
      avatar_url TEXT NOT NULL,
      short_bio TEXT NOT NULL,
      full_bio TEXT NOT NULL,
      experience_years INTEGER NOT NULL,
      skills_json TEXT NOT NULL,
      projects_json TEXT NOT NULL,
      contacts_json TEXT NOT NULL
    );
  `);

  const countRow = db.prepare("SELECT COUNT(*) as cnt FROM members").get() as { cnt: number };
  if (countRow.cnt === 0) {
    const raw = fs.readFileSync(seedFilePath, "utf-8");
    const parsed = SeedDataSchema.parse(JSON.parse(raw));

    db.prepare(`
      INSERT OR REPLACE INTO team_overview (id, team_name, slogan, description, founded_year, contact_email, github_url)
      VALUES (1, ?, ?, ?, ?, ?, ?)
    `).run(
      parsed.team.teamName,
      parsed.team.slogan,
      parsed.team.description,
      parsed.team.foundedYear,
      parsed.team.contactEmail,
      parsed.team.githubUrl ?? null
    );

    const insertMember = db.prepare(`
      INSERT INTO members (
        id, name, role, role_title, avatar_url, short_bio,
        full_bio, experience_years, skills_json, projects_json, contacts_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const m of parsed.members) {
      insertMember.run(
        m.id,
        m.name,
        m.role,
        m.roleTitle,
        m.avatarUrl,
        m.shortBio,
        m.fullBio,
        m.experienceYears,
        JSON.stringify(m.skills),
        JSON.stringify(m.projects),
        JSON.stringify(m.contacts)
      );
    }
  }

  return {
    getTeamOverview(): TeamOverview {
      const row = db.prepare("SELECT * FROM team_overview WHERE id = 1").get() as Record<string, unknown>;
      return {
        teamName: String(row.team_name),
        slogan: String(row.slogan),
        description: String(row.description),
        foundedYear: Number(row.founded_year),
        contactEmail: String(row.contact_email),
        githubUrl: row.github_url ? String(row.github_url) : undefined,
      };
    },

    listMembers(role?: RoleType): MemberSummary[] {
      const rows = role
        ? (db.prepare("SELECT id, name, role, role_title, avatar_url, short_bio, skills_json FROM members WHERE role = ? ORDER BY rowid").all(role) as Record<string, unknown>[])
        : (db.prepare("SELECT id, name, role, role_title, avatar_url, short_bio, skills_json FROM members ORDER BY rowid").all() as Record<string, unknown>[]);

      return rows.map((r) => ({
        id: String(r.id),
        name: String(r.name),
        role: String(r.role) as RoleType,
        roleTitle: String(r.role_title),
        avatarUrl: String(r.avatar_url),
        shortBio: String(r.short_bio),
        skills: JSON.parse(String(r.skills_json)),
      }));
    },

    getMemberById(id: string): MemberDetail | null {
      const r = db.prepare("SELECT * FROM members WHERE id = ?").get(id) as Record<string, unknown> | undefined;
      if (!r) return null;
      return {
        id: String(r.id),
        name: String(r.name),
        role: String(r.role) as RoleType,
        roleTitle: String(r.role_title),
        avatarUrl: String(r.avatar_url),
        shortBio: String(r.short_bio),
        fullBio: String(r.full_bio),
        experienceYears: Number(r.experience_years),
        skills: JSON.parse(String(r.skills_json)),
        projects: JSON.parse(String(r.projects_json)),
        contacts: JSON.parse(String(r.contacts_json)),
      };
    },

    close() {
      db.close();
    },
  };
}
