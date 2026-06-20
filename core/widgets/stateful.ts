// core/widgets/stateful.ts
import { Widget } from "./base";

import { StatefulElement, type State } from "../elements/stateful";
import type { Element } from "../elements";

// 2. Сам виджет-конфигурация
export abstract class StatefulWidget extends Widget {
  public abstract createState(): State<StatefulWidget>;

  public override createElement(): Element {
    return new StatefulElement(this);
  }
}
