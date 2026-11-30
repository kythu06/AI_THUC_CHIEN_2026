import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  timeout: 30000,
  use: {
    baseURL: "http://127.0.0.1:3005",
    headless: true
  },
  webServer: {
    command: "node backend/dist/index.js",
    url: "http://127.0.0.1:3005/api/health",
    env: {
      NODE_ENV: "production",
      PORT: "3005",
      HOST: "127.0.0.1"
    },
    reuseExistingServer: false,
    timeout: 15000
  }
});
