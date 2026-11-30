import express, { type Request, type Response } from "express";
import fs from "node:fs";
import path from "node:path";
import { RoleSchema } from "./types.js";
import type { TeamRepository } from "./db.js";

export function createApp(repo: TeamRepository, clientDistDir?: string) {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ ok: true, status: "healthy" });
  });

  app.get("/api/team", (_req: Request, res: Response) => {
    try {
      const team = repo.getTeamOverview();
      res.json(team);
    } catch {
      res.status(500).json({ error: "Failed to load team overview" });
    }
  });

  app.get("/api/members", (req: Request, res: Response) => {
    const rawRole = req.query.role;
    if (rawRole !== undefined && rawRole !== "" && rawRole !== "All") {
      const parsed = RoleSchema.safeParse(rawRole);
      if (!parsed.success) {
        res.status(400).json({ error: "Invalid role filter. Expected PM, BA, FE, or BE." });
        return;
      }
      res.json(repo.listMembers(parsed.data));
      return;
    }
    res.json(repo.listMembers());
  });

  app.get("/api/members/:id", (req: Request, res: Response) => {
    const id = String(req.params.id ?? "").trim();
    if (!id) {
      res.status(400).json({ error: "Member id is required" });
      return;
    }
    const member = repo.getMemberById(id);
    if (!member) {
      res.status(404).json({ error: "Member not found" });
      return;
    }
    res.json(member);
  });

  if (clientDistDir && fs.existsSync(clientDistDir)) {
    app.use(express.static(clientDistDir));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      res.sendFile(path.join(clientDistDir, "index.html"));
    });
  }

  return app;
}
