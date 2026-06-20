import type { Page } from "playwright";
import type { Widget } from "../widgets";
import { type DisplayList } from "../root/types";
import { logger } from "../common";
import { BoxConstraints, Offset } from "./geometry";

import { TextMeasurementProvider } from "./text-provider";
import { GestureProcessor } from "./gesture-processor";
import { Element } from "../elements";

export class RenderEngine {
  private page: Page;
  private viewportWidth: number = 800;
  private viewportHeight: number = 600;
  private rootElement: Element | null = null;

  private lastWidgetTree!: Widget;

  private textProvider: TextMeasurementProvider;
  private gestureProcessor: GestureProcessor;

  constructor(page: Page) {
    this.page = page;

    // Инициализируем подсистемы
    this.textProvider = new TextMeasurementProvider(this.page);
    this.textProvider.init();

    this.gestureProcessor = new GestureProcessor(
      this.page,
      () => this.rootElement?.renderNode ?? null,
    );
    this.gestureProcessor.init();

    // СВЯЗЫВАЕМ СЛОЙ ЭЛЕМЕНТОВ С ДВИЖКОМ:
    // Когда любой элемент вызовет markNeedsBuild(), движок запустит повторный render()
    Element.onNeedScheduleFrame = () => {
      logger.info(
        "[Engine]: Сработал триггер setState! Перерисовываем кадр...",
      );
      // Запускаем рендер с тем же самым корневым виджетом,
      // но слой элементов внутри сделает rebuild() для грязных нод!
      this.render(this.lastWidgetTree);
    };
  }

  public async render(newWidgetTree: Widget): Promise<void> {
    this.lastWidgetTree = newWidgetTree; // Сохраняем чертеж

    logger.info("=== СТАРТ КОНВЕЙЕРА РЕНДЕРИНГА ===");

    if (this.rootElement === null) {
      logger.info("[Engine]: Первый запуск. Инициализация Element Tree.");
      this.rootElement = newWidgetTree.createElement();
      this.rootElement.mount();
    } else {
      logger.info("[Engine]: Обновление кадра. Сверяем свойства виджетов.");
      this.rootElement.update(newWidgetTree);
    }

    // Синхронные фазы layout и paint остаются неизменными...
    const renderTree = this.rootElement.renderNode;
    await renderTree.precomputeMetrics(); // Используем ваш новый полиморфный метод!

    const rootConstraints = new BoxConstraints(
      0,
      this.viewportWidth,
      0,
      this.viewportHeight,
    );
    renderTree.layout(rootConstraints);
    renderTree.position = new Offset(0, 0);

    const displayList: DisplayList = [];
    renderTree.paint(displayList, new Offset(0, 0));

    await this.page.waitForFunction(
      () => typeof (window as any).rasterize === "function",
    );
    await this.page.evaluate((list: DisplayList) => {
      (window as any).rasterize(list);
    }, displayList);

    logger.info(`Кадр отрисован. Команд: ${displayList.length}`);
  }
}
