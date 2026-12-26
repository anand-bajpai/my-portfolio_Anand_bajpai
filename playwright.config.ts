import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: { baseURL: "http://127.0.0.1:3000", trace: "retain-on-failure" },
  webServer: [
    { command: "python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000", url: "http://127.0.0.1:8000/health", reuseExistingServer: true },
    { command: "npm run start", url: "http://127.0.0.1:3000", reuseExistingServer: true }
  ]
});
