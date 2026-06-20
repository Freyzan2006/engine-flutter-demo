import { RenderColumn } from "../render/render-column";
import { Element } from "../elements";
import type { Column } from "../widgets/column";
import { Widget } from "../widgets";

export class ColumnElement extends Element {
  // Храним массив долгоживущих дочерних элементов
  private childElements: Element[] = [];

  private get columnWidget() {
    return this.widget as Column;
  }
  private get columnNode() {
    return this.renderNode as RenderColumn;
  }

  public mount(): void {
    this.renderNode = new RenderColumn();

    // Монтируем всех детей из конфигурации виджета
    const widgets = this.columnWidget.children;
    this.childElements = widgets.map((widget) => {
      const element = widget.createElement();
      element.mount();
      return element;
    });

    // Синхронизируем массив рендер-нод детей с нодой колонки
    this.columnNode.children = this.childElements.map((el) => el.renderNode);
  }

  public update(newWidget: Widget): void {
    this.widget = newWidget;
    const newWidgets = this.columnWidget.children;

    const oldLength = this.childElements.length;
    const newLength = newWidgets.length;
    const minLength = Math.min(oldLength, newLength);

    const nextChildElements: Element[] = [];

    // 1. Шагаем по общей длине списков и обновляем/заменяем элементы
    for (let i = 0; i < minLength; i++) {
      const oldElement = this.childElements[i];
      const newWidget = newWidgets[i];

      if (Widget.canUpdate(oldElement.widget, newWidget)) {
        // Пропсы или ключи совместимы — просто обновляем существующий элемент
        oldElement.update(newWidget);
        nextChildElements.push(oldElement);
      } else {
        // Радикальное изменение: старый элемент на свалку, создаем новый
        console.log(
          `[Diffing Column]: Ребенок на индексе ${i} изменился. Пересоздаем.`,
        );
        const newElement = newWidget.createElement();
        newElement.mount();
        nextChildElements.push(newElement);
      }
    }

    // 2. Если добавлены новые виджеты — доращиваем дерево элементов
    if (newLength > oldLength) {
      for (let i = minLength; i < newLength; i++) {
        const newElement = newWidgets[i].createElement();
        newElement.mount();
        nextChildElements.push(newElement);
      }
    }

    // 3. Сохраняем обновленный массив элементов
    this.childElements = nextChildElements;

    // 4. Передаем актуальный массив рендер-нод в графический слой
    this.columnNode.children = this.childElements.map((el) => el.renderNode);
  }
}
