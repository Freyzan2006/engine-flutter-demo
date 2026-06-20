import { RenderContainer } from "../render/render-container";
import { Widget } from "../widgets";
import { Element } from "./base";

export class ContainerElement extends Element {
  private childElement: Element | null = null;

  private get containerWidget() {
    return this.widget as any;
  }
  private get containerNode() {
    return this.renderNode as RenderContainer;
  }

  public mount(): void {
    this.renderNode = new RenderContainer(
      this.containerWidget.props.width,
      this.containerWidget.props.height,
      this.containerWidget.props.color,
    );

    if (this.containerWidget.props.child) {
      this.childElement = this.containerWidget.props.child.createElement();
      this.childElement.mount();
      this.containerNode.child = this.childElement.renderNode;
    }
  }

  public update(newWidget: Widget): void {
    this.widget = newWidget;

    // Синхронизируем пропсы самого контейнера
    this.containerNode.width = this.containerWidget.props.width;
    this.containerNode.height = this.containerWidget.props.height;
    this.containerNode.color = this.containerWidget.props.color;

    const newChildWidget = this.containerWidget.props.child;

    if (newChildWidget) {
      if (this.childElement) {
        // Умная проверка ребенка по Key
        if (Widget.canUpdate(this.childElement.widget, newChildWidget)) {
          this.childElement.update(newChildWidget);
        } else {
          console.log(
            `[Diffing Container Child]: Ключ изменился. Пересоздаем внутренний элемент.`,
          );
          this.childElement = newChildWidget.createElement();
          this.childElement.mount();
        }
      } else {
        // Ребенка не было — создаем
        this.childElement = newChildWidget.createElement();
        this.childElement.mount();
      }
      this.containerNode.child = this.childElement.renderNode;
    } else {
      // Ребенка удалили
      this.childElement = null;
      this.containerNode.child = null;
    }
  }
}
