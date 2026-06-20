// core/render/render-container.ts (или внутри файла нод)
import { BoxConstraints, Offset, Size } from "../root/geometry";
import type { DisplayList } from "../root/types";
import { RenderObjectWithChildMixin } from "./nodes"; // Обязательно!

export class RenderContainer extends RenderObjectWithChildMixin {
  constructor(
    public width?: number,
    public height?: number,
    public color?: string,
  ) {
    super();
  }

  public layout(constraints: BoxConstraints): void {
    // Вычисляем размеры контейнера исходя из его пропсов или ограничений
    const w = this.width ?? constraints.maxWidth;
    const h = this.height ?? constraints.maxHeight;
    this.size = constraints.constrainSize(w, h);

    if (this.child) {
      // Передаем ограничения ребенку (внутреннему Center)
      const childConstraints = new BoxConstraints(
        0,
        this.size.width,
        0,
        this.size.height,
      );
      this.child.layout(childConstraints);
      this.child.position = new Offset(0, 0); // Дочерний центр прижат к левому верхнему углу контейнера
    }
  }

  public paint(displayList: DisplayList, absoluteOffset: Offset): void {
    // 1. Рисуем сам контейнер
    if (this.color) {
      displayList.push({
        type: "drawRect",
        x: absoluteOffset.x,
        y: absoluteOffset.y,
        w: this.size.width,
        h: this.size.height,
        color: this.color,
      } as any);
    }

    // 2. Отрисовываем ребенка
    if (this.child) {
      const childAbsoluteOffset = new Offset(
        absoluteOffset.x + this.child.position.x,
        absoluteOffset.y + this.child.position.y,
      );
      this.child.paint(displayList, childAbsoluteOffset);
    }
  }
}
