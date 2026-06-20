import { Widget, type StatelessWidget } from "../widgets";
import { Element } from "./base";

export class StatelessElement extends Element {
  private childElement!: Element;

  public mount(): void {
    const nextWidget = this.widget as StatelessWidget;
    const builtWidget = nextWidget.build();

    this.childElement = builtWidget.createElement();
    this.childElement.mount();

    this.renderNode = this.childElement.renderNode;
  }

  public update(newWidget: Widget): void {
    this.widget = newWidget;
    const nextWidget = this.widget as StatelessWidget;
    const builtWidget = nextWidget.build();

    // ПРОВЕРКА КЛЮЧА И ТИПА
    if (Widget.canUpdate(this.childElement.widget, builtWidget)) {
      // Ключи совпали! Просто обновляем внутренности элемента (нода выживает)
      this.childElement.update(builtWidget);
    } else {
      // Ключи НЕ совпали! Старый элемент и его ноду выбрасываем, строим заново
      console.log(
        `[Diffing]: Ключ или тип изменился для ${builtWidget.constructor.name}. Пересоздаем элемент.`,
      );

      this.childElement = builtWidget.createElement();
      this.childElement.mount(); // Новая тяжелая нода
    }

    this.renderNode = this.childElement.renderNode;
  }
}
