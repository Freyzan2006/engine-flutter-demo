// core/render/render-column.ts
import { BoxConstraints, Offset, Size } from "../root/geometry";
import type { DisplayList } from "../root/types";
import { RenderBoxContainerDefaultsMixin } from "./nodes";

export class RenderColumn extends RenderBoxContainerDefaultsMixin {
  public layout(constraints: BoxConstraints): void {
    let allocatedHeight = 0;
    let maxWidth = 0;

    // 1. Фаза Layout для каждого ребенка
    for (const child of this.children) {
      const childConstraints = new BoxConstraints(
        0,
        constraints.maxWidth,
        0,
        Math.max(0, constraints.maxHeight - allocatedHeight),
      );

      child.layout(childConstraints);

      // Позиционируем ребенка строго под предыдущим
      child.position = new Offset(0, allocatedHeight);

      // Накапливаем общие габариты колонки
      allocatedHeight += child.size.height;
      maxWidth = Math.max(maxWidth, child.size.width);
    }

    // 2. Устанавливаем итоговый размер самой колонки
    this.size = constraints.constrainSize(maxWidth, allocatedHeight);
  }

  public paint(displayList: DisplayList, absoluteOffset: Offset): void {
    // Отрисовываем каждого ребенка с учетом его относительной позиции в колонке
    for (const child of this.children) {
      const childAbsoluteOffset = new Offset(
        absoluteOffset.x + child.position.x,
        absoluteOffset.y + child.position.y,
      );
      child.paint(displayList, childAbsoluteOffset);
    }
  }
}
