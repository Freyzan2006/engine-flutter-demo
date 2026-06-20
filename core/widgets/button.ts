import { ButtonElement, Element } from "../elements";
import { Widget } from "./base";

export class Button extends Widget {
  public readonly child: Widget;
  public readonly color: string;
  public readonly onPressed: () => void;

  constructor(props: {
    child: Widget;
    onPressed: () => void;
    color?: string;
    key?: any;
  }) {
    super(props);
    this.child = props.child;
    this.onPressed = props.onPressed;
    this.color = props.color ?? "#2196F3";
  }

  public override createElement(): Element {
    return new ButtonElement(this);
  }
}
