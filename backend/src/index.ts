import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createApp } from "./app.js";
import { createTeamDatabase } from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const backendDir = fs.existsSync(path.join(process.cwd(), "data", "team.seed.json"))
  ? process.cwd()
  : path.resolve(__dirname, "..");

const PORT = Number(process.env.PORT ?? 3005);
const HOST = process.env.HOST ?? "127.0.0.1";
const DB_PATH = process.env.DB_PATH ?? path.join(backendDir, "data", "team.sqlite");
const SEED_PATH = path.join(backendDir, "data", "team.seed.json");
const CLIENT_DIST = path.resolve(backendDir, "..", "frontend", "dist");

const repo = createTeamDatabase(DB_PATH, SEED_PATH);
const app = createApp(repo, process.env.NODE_ENV === "production" ? CLIENT_DIST : undefined);

app.listen(PORT, HOST, () => {
  console.log(`Team Portfolio API listening on http://${HOST}:${PORT}`);
});
