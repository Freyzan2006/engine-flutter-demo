// core/widgets/container.ts
import { Widget } from "./base"; // Импорт из одного чистого источника
import { ContainerElement } from "../elements/container";
import type { Element } from "../elements";

export class Container extends Widget {
  public createElement(): Element {
    return new ContainerElement(this);
  }
}
