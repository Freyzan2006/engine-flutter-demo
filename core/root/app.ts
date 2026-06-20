import { chromium } from "playwright";
import path from "path";
import type { Browser, Page } from "playwright";

import type { Widget } from "../widgets";

import readline from "readline";
import { RenderEngine } from "./engine";
import { logger } from "../common";

import fs from "fs";

export async function runApp(widget: Widget) {
  const browser: Browser = await chromium.launch({ headless: false });
  const page: Page = await browser.newPage();

  // Путь к index.html относительно этого файла
  const htmlPath = path.resolve(process.cwd(), "embedder/index.html");

  logger.info(`Попытка загрузить HTML по пути: file://${htmlPath}`);
  await page.goto(`file://${htmlPath}`);

  // Читаем скомпилированный JS-код растеризатора
  const rasterizerPath = path.resolve(process.cwd(), "embedder/rasterizer.js");
  const rasterizerCode = fs.readFileSync(rasterizerPath, "utf8");

  // Внедряем на страницу. Скрипт выполнится и сам вызовет initBrowserRasterizer()
  await page.addScriptTag({ content: rasterizerCode });

  // Подключаем логирование из браузера СТРОГО после внедрения скрипта,
  // чтобы увидеть заветный лог "[Embedder]: Успешно подключен"
  page.on("console", (msg) => console.log(`[БРАУЗЕР]: ${msg.text()}`));

  // Добавим вывод логов из браузера прямо в терминал Node.js для отладки
  page.on("console", (msg) => console.log(`[БРАУЗЕР]: ${msg.text()}`));

  const engine = new RenderEngine(page);

  logger.info("--- РЕНДЕРИМ КАДР 1 ---");

  await engine.render(widget);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  logger.info("--- РЕНДЕРИМ КАДР 2 (Изменение ключа/текста) ---");

  logger.info("Кадр успешно отрендерен на Canvas!");
  logger.info("Нажмите Ctrl+C в терминале или Enter, чтобы закрыть движок...");

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("", () => {
    browser.close();
    process.exit(0);
  });
}
