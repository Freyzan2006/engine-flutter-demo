import type { RenderNode } from "../render/nodes";
import type { Widget } from "../widgets";

export abstract class Element {
  public widget: Widget;
  public renderNode!: any; // Ссылка на связанную рендер-ноду

  // Флаг, указывающий, что состояние элемента изменилось и его нужно пересобрать
  public isDirty: boolean = false;

  constructor(widget: Widget) {
    this.widget = widget;
  }

  public abstract mount(): void;
  public abstract update(newWidget: Widget): void;

  /**
   * Помечает элемент как требующий обновления и запрашивает новый кадр у движка
   */
  public markNeedsBuild(): void {
    if (this.isDirty) return; // Чтобы избежать дублирования в одном кадре
    this.isDirty = true;

    // Глобальный триггер для нашего RenderEngine.
    // Нам понадобится способ сказать движку: "Эй, перерисуй меня!"
    if (Element.onNeedScheduleFrame) {
      Element.onNeedScheduleFrame();
    }
  }

  // Статический колбэк, который свяжет слой элементов с инстансом RenderEngine
  public static onNeedScheduleFrame?: () => void;
}
