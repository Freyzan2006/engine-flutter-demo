import { RenderText } from "../render/render-text";
import type { Widget } from "../widgets";
import { Element } from "./base";

export class TextElement extends Element {
  // Утилитные геттеры для удобного приведения типов
  private get textWidget() {
    return this.widget as Text;
  }
  private get textNode() {
    return this.renderNode as RenderText;
  }

  public mount(): void {
    // Создаем тяжелую рендер-ноду один раз при монтировании
    this.renderNode = new RenderText(
      this.textWidget.text,
      this.textWidget.style.color ?? "#ffffff",
      this.textWidget.style.fontSize ?? 16,
      this.textWidget.style.fontFamily ?? "Arial",
    );
  }

  public update(newWidget: Widget): void {
    const nextWidget = newWidget as Text;
    this.widget = nextWidget; // Заменяем старый чертеж на новый

    // Мутабельно обновляем свойства существующей ноды рендеринга.
    // ВАЖНО: Внутри самого RenderText эти свойства должны иметь public сеттеры!
    this.textNode.updateTextProperties(
      nextWidget.text,
      nextWidget.style.color ?? "#ffffff",
      nextWidget.style.fontSize ?? 16,
      nextWidget.style.fontFamily ?? "Arial",
    );
  }
}
