import { defineConfig } from "@playwright/test";
const baseURL = process.env.TEST_BASE_URL ?? "http://127.0.0.1:3000";
export default defineConfig({
  testDir: "./tests",
  testMatch: "*.spec.ts",
  workers: 2,
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: process.env.TEST_BASE_URL
    ? undefined
    : {
        command: "npm run start -- -H 0.0.0.0 -p 3000",
        url: "http://127.0.0.1:3000",
        reuseExistingServer: true,
      },
});
