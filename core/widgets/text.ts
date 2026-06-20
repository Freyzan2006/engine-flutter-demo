import { Widget } from "./base";
import { TextElement } from "../elements/text";
import type { Element } from "../elements";

export interface TextStyle {
  color?: string;
  fontSize?: number;
  fontFamily?: string;
}

export class Text extends Widget {
  // Проверьте, чтобы здесь было написано public
  constructor(
    public text: string,
    public style: TextStyle = {},
  ) {
    super();
  }

  public override createElement(): Element {
    return new TextElement(this);
  }
}
