import { StatelessElement } from "../elements/stateless";
import { Widget } from "./base";
import type { Element } from "../elements";

export abstract class StatelessWidget extends Widget {
  public abstract build(): Widget;

  public override createElement(): Element {
    return new StatelessElement(this);
  }
}
