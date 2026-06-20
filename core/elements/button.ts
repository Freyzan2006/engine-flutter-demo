import { RenderButton } from "../render";
import { Button, Widget } from "../widgets";
import { Element } from "./base";

export class ButtonElement extends Element {
  private childElement: Element | null = null;

  private get buttonWidget() {
    return this.widget as Button;
  }
  private get buttonNode() {
    return this.renderNode as RenderButton;
  }

  public mount(): void {
    // Создаем ноду и передаем туда цвет и колбэк клика
    this.renderNode = new RenderButton(
      this.buttonWidget.color,
      this.buttonWidget.onPressed,
    );

    if (this.buttonWidget.child) {
      this.childElement = this.buttonWidget.child.createElement();
      this.childElement.mount();
      this.buttonNode.child = this.childElement.renderNode;
    }
  }

  public update(newWidget: Widget): void {
    this.widget = newWidget;

    // Мутабельно обновляем свойства ноды при перерисовке кадра
    this.buttonNode.color = this.buttonWidget.color;
    this.buttonNode.onPressed = this.buttonWidget.onPressed;

    if (this.buttonWidget.child) {
      if (
        this.childElement &&
        Widget.canUpdate(this.childElement.widget, this.buttonWidget.child)
      ) {
        this.childElement.update(this.buttonWidget.child);
      } else {
        this.childElement = this.buttonWidget.child.createElement();
        this.childElement.mount();
      }
      this.buttonNode.child = this.childElement.renderNode;
    } else {
      this.childElement = null;
      this.buttonNode.child = null;
    }
  }
}
