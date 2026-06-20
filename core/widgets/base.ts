import type { Key } from "../common";
import { Element } from "../elements";

export interface WidgetProps {
  key?: Key;
  [key: string]: any;
}

export abstract class Widget {
  public readonly key: Key | null;

  constructor(public readonly props: WidgetProps = {}) {
    this.key = props.key ?? null;
  }

  public abstract createElement(): Element;

  public static canUpdate(oldWidget: Widget, newWidget: Widget): boolean {
    const sameType = oldWidget.constructor === newWidget.constructor;
    const sameKey =
      (oldWidget.key === null && newWidget.key === null) ||
      (oldWidget.key !== null && oldWidget.key.equals(newWidget.key));

    return sameType && sameKey;
  }
}
