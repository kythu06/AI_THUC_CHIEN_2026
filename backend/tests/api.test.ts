import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import request from "supertest";
import { createTeamDatabase } from "../src/db.js";
import { createApp } from "../src/app.js";

test("Team Portfolio REST API covers health, team, members, filter & 400/404", async () => {
  const seedPath = path.resolve(process.cwd(), "data", "team.seed.json");
  const repo = createTeamDatabase(":memory:", seedPath);
  const app = createApp(repo);

  try {
    const health = await request(app).get("/api/health");
    assert.equal(health.status, 200);
    assert.deepEqual(health.body, { ok: true, status: "healthy" });

    const team = await request(app).get("/api/team");
    assert.equal(team.status, 200);
    assert.equal(team.body.teamName, "ADLC01 Team — AI Thực Chiến 2026");
    assert.equal(team.body.contactEmail, "nguyenlekythu3229@gmail.com");

    const allMembers = await request(app).get("/api/members");
    assert.equal(allMembers.status, 200);
    assert.equal(allMembers.body.length, 4);
    assert.deepEqual(
      allMembers.body.map((m: { role: string }) => m.role),
      ["PM", "BA", "FE", "BE"]
    );

    const feMembers = await request(app).get("/api/members?role=FE");
    assert.equal(feMembers.status, 200);
    assert.equal(feMembers.body.length, 1);
    assert.equal(feMembers.body[0].role, "FE");

    const invalidRole = await request(app).get("/api/members?role=INVALID");
    assert.equal(invalidRole.status, 400);

    const detail = await request(app).get("/api/members/mem-pm-01");
    assert.equal(detail.status, 200);
    assert.equal(detail.body.id, "mem-pm-01");
    assert.equal(detail.body.projects.length, 1);
    assert.equal(detail.body.contacts.email, "nguyenlekythu3229@gmail.com");

    const notFound = await request(app).get("/api/members/unknown");
    assert.equal(notFound.status, 404);
  } finally {
    repo.close();
  }
});
