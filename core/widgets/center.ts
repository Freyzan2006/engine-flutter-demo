// core/widgets/center.ts
import { Widget } from "./base";
import type { Element } from "../elements";
import { CenterElement } from "../elements/center";

// 2. ОБНОВЛЕННЫЙ ВИДЖЕТ ЦЕНТРА
export class Center extends Widget {
  public override createElement(): Element {
    return new CenterElement(this);
  }
}
