import { ColumnElement } from "../elements";
import { Widget } from "./base";

// 3. САМ ВИДЖЕТ COLUMN
export class Column extends Widget {
  public readonly children: Widget[];

  constructor(props: { children: Widget[]; key?: any }) {
    super(props);
    this.children = props.children;
  }

  public override createElement(): Element {
    return new ColumnElement(this);
  }
}
