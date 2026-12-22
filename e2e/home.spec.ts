import { expect, test, type Page } from "@playwright/test";

/** Replaces the browser's speech engine, so the words are known and no audio leaves the machine. */
const fakeSpeech = (page: Page) =>
  page.addInitScript(() => {
    class Fake {
      onresult?: (event: unknown) => void;
      onend?: () => void;
      start() {
        (window as unknown as { engine: Fake }).engine = this;
      }
      stop() {
        setTimeout(() => this.onend?.(), 30);
      }
      abort() {}
      hear(transcript: string) {
        this.onresult?.({ results: [[{ transcript }]] });
      }
    }
    Object.assign(window, { SpeechRecognition: Fake, webkitSpeechRecognition: Fake });
  });
const hear = (page: Page, words: string) =>
  page.evaluate((text) => (window as unknown as { engine: { hear(t: string): void } }).engine.hear(text), words);
const agree = (page: Page) => page.addInitScript(() => localStorage.setItem("memo:voice-ok", "1"));
const mood = (page: Page) => page.locator("[data-mood]");

test("holding space listens and releasing it finishes", async ({ page }) => {
  await fakeSpeech(page);
  await agree(page);
  await page.goto("/");
  await expect(mood(page)).toHaveAttribute("data-mood", "asleep");
  await page.keyboard.down("Space");
  await expect(mood(page)).toHaveAttribute("data-mood", "listen");
  await hear(page, "me voy a Cusco");
  await expect(page.locator(".words")).toHaveText("me voy a Cusco");
  await page.keyboard.up("Space");
  await expect(mood(page)).toHaveAttribute("data-mood", "happy");
  await expect(page.getByRole("status")).toHaveText("¡Te oí!");
});

test("asks before the first use of the microphone", async ({ page }) => {
  await fakeSpeech(page);
  await page.goto("/");
  await page.keyboard.press("Space");
  await expect(page.getByRole("status")).toContainText("puede enviar tu voz");
  await page.getByRole("button", { name: "Sí, escúchame" }).click();
  await expect(page.getByRole("status")).toContainText("Mantén espacio");
  await page.locator("body").click({ position: { x: 5, y: 5 } });
  await page.keyboard.down("Space");
  await expect(mood(page)).toHaveAttribute("data-mood", "listen");
  await page.keyboard.up("Space");
});

test("pressing and holding Memo also listens", async ({ page }) => {
  await fakeSpeech(page);
  await agree(page);
  await page.goto("/");
  await page.locator(".memo").hover();
  await page.mouse.down();
  await expect(mood(page)).toHaveAttribute("data-mood", "listen");
  await hear(page, "hola");
  await page.mouse.up();
  await expect(mood(page)).toHaveAttribute("data-mood", "happy");
});

test("typing works, with real spaces", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Escribir" }).click();
  await page.keyboard.type("me voy a Cusco");
  await page.keyboard.press("Enter");
  await expect(page.locator(".words")).toHaveText("me voy a Cusco");
});

test("a short tap of space presses the focused button", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Escribir" }).focus();
  await page.keyboard.press("Space");
  await expect(page.getByRole("textbox")).toBeFocused();
});

test("without speech support it offers typing", async ({ page }) => {
  await page.addInitScript(() => Object.assign(window, { SpeechRecognition: undefined, webkitSpeechRecognition: undefined }));
  await page.goto("/");
  await page.keyboard.press("Space");
  await expect(page.getByRole("status")).toContainText("no convierte voz en texto");
  await expect(page.getByRole("textbox")).toBeVisible();
});

test.describe("in English", () => {
  test.use({ locale: "en-US" });
  test("uses the browser's language", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByText("Your memory, ready to use.")).toBeVisible();
  });
});

for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1440, 900]]) {
  test(`everything fits at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByRole("button", { name: "Escribir" })).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".memo")).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}
