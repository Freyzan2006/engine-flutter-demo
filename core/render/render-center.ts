import { BoxConstraints, Offset } from "../root/geometry";
import type { DisplayList } from "../root/types";
import { RenderNode, RenderObjectWithChildMixin } from "./nodes";

// export class RenderCenter extends RenderNode {
//   // Свойство должно называться строго public child, чтобы и элемент,
//   // и движок RenderEngine видели его по одному ключу!
//   constructor(public child: RenderNode | null = null) {
//     super();
//   }

//   public layout(constraints: BoxConstraints): void {
//     if (this.child) {
//       // Передаем ребенку ослабленные ограничения (он может быть любого размера до maxWidth/maxHeight)
//       const childConstraints = new BoxConstraints(
//         0,
//         constraints.maxWidth,
//         0,
//         constraints.maxHeight,
//       );
//       this.child.layout(childConstraints);

//       // Центрируем: (Размер центра - Размер ребенка) / 2
//       const centerX = (constraints.maxWidth - this.child.size.width) / 2;
//       const centerY = (constraints.maxHeight - this.child.size.height) / 2;

//       this.child.position = new Offset(centerX, centerY);
//       this.size = constraints.constrainSize(
//         constraints.maxWidth,
//         constraints.maxHeight,
//       );
//     } else {
//       this.size = constraints.constrainSize(0, 0);
//     }
//   }

//   public paint(displayList: DisplayList, absoluteOffset: Offset): void {
//     if (this.child) {
//       // Рассчитываем абсолютные координаты для ребенка с учетом его сдвига к центру
//       const childAbsoluteOffset = new Offset(
//         absoluteOffset.x + this.child.position.x,
//         absoluteOffset.y + this.child.position.y,
//       );
//       this.child.paint(displayList, childAbsoluteOffset);
//     }
//   }
// }
//

export class RenderCenter extends RenderObjectWithChildMixin {
  public layout(constraints: BoxConstraints): void {
    // Центр забирает всё доступное пространство (800x600 на старте)
    this.size = constraints.constrainSize(
      constraints.maxWidth,
      constraints.maxHeight,
    );

    if (this.child) {
      // Ребенок может быть любого размера в пределах родителя
      const childConstraints = new BoxConstraints(
        0,
        constraints.maxWidth,
        0,
        constraints.maxHeight,
      );
      this.child.layout(childConstraints);

      // Математика центрирования: (ШиринаЦентра - ШиринаРебенка) / 2
      const cx = (this.size.width - this.child.size.width) / 2;
      const cy = (this.size.height - this.child.size.height) / 2;

      this.child.position = new Offset(cx, cy);
    }
  }

  public paint(displayList: DisplayList, absoluteOffset: Offset): void {
    if (this.child) {
      // Считаем абсолютные координаты ребенка на Canvas
      const childAbsoluteOffset = new Offset(
        absoluteOffset.x + this.child.position.x,
        absoluteOffset.y + this.child.position.y,
      );
      this.child.paint(displayList, childAbsoluteOffset);
    }
  }
}
