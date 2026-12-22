import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  use: {
    baseURL: "http://127.0.0.1:4317",
    channel: "chrome",
    locale: "es-PE",
    permissions: ["microphone"],
    launchOptions: { args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] },
  },
  webServer: {
    command: "npm run build && npm run start -- -p 4317 -H 127.0.0.1",
    url: "http://127.0.0.1:4317",
    timeout: 120_000,
  },
});
