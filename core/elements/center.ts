import { RenderCenter } from "../render/render-center";
import { Widget } from "../widgets";
import { Element } from "./base";

// core/widgets/center.ts
export class CenterElement extends Element {
  private childElement: Element | null = null;

  private get centerWidget() {
    return this.widget as any;
  }
  private get centerNode() {
    return this.renderNode as RenderCenter;
  }

  public mount(): void {
    this.renderNode = new RenderCenter(); // Создаем ноду

    if (this.centerWidget.props.child) {
      this.childElement = this.centerWidget.props.child.createElement();
      this.childElement.mount();

      // КРИТИЧЕСКАЯ СВЯЗКА: отдаем рендер-ноду ребенка родителю!
      this.centerNode.child = this.childElement.renderNode;
    }
  }

  public update(newWidget: Widget): void {
    this.widget = newWidget;
    const newChildWidget = this.centerWidget.props.child;

    if (newChildWidget) {
      if (this.childElement) {
        if (Widget.canUpdate(this.childElement.widget, newChildWidget)) {
          this.childElement.update(newChildWidget);
        } else {
          this.childElement = newChildWidget.createElement();
          this.childElement.mount();
        }
      } else {
        this.childElement = newChildWidget.createElement();
        this.childElement.mount();
      }
      // КРИТИЧЕСКАЯ СВЯЗКА ПРИ ОБНОВЛЕНИИ КАДРА:
      this.centerNode.child = this.childElement.renderNode;
    } else {
      this.childElement = null;
      this.centerNode.child = null;
    }
  }
}
