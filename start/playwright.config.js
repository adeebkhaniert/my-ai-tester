import { defineConfig } from "@playwright/test";

process.loadEnvFile();

export default defineConfig({
  testDir: "tests",
  use: { baseURL: process.env.API },
  webServer: {
    command: "npm run shop",
    url: "http://localhost:4000/books",
    reuseExistingServer: true,
  },
});
