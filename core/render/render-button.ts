// core/render/render-button.ts
import { BoxConstraints, Offset, Size } from "../root/geometry";
import type { DisplayList } from "../root/types";
import { RenderObjectWithChildMixin } from "./nodes";

export class RenderButton extends RenderObjectWithChildMixin {
  constructor(
    public color: string = "#2196F3", // Синий цвет по умолчанию
    public onPressed: () => void,
  ) {
    super();
  }

  // Метод проверки: попал ли клик мыши в границы этой кнопки (Hit Test)
  isHit(absoluteClickOffset: Offset, buttonAbsoluteOffset: Offset): boolean {
    return (
      absoluteClickOffset.x >= buttonAbsoluteOffset.x &&
      absoluteClickOffset.x <= buttonAbsoluteOffset.x + this.size.width &&
      absoluteClickOffset.y >= buttonAbsoluteOffset.y &&
      absoluteClickOffset.y <= buttonAbsoluteOffset.y + this.size.height
    );
  }

  public layout(constraints: BoxConstraints): void {
    // Даем ребенку (тексту) внутренние отступы (padding) по 12px сверху/снизу и 24px слева/справа
    const paddingX = 24;
    const paddingY = 12;

    if (this.child) {
      this.child.layout(
        new BoxConstraints(
          0,
          constraints.maxWidth - paddingX * 2,
          0,
          constraints.maxHeight - paddingY * 2,
        ),
      );

      // Позиционируем текст внутри кнопки с учетом паддингов
      this.child.position = new Offset(paddingX, paddingY);

      // Размер кнопки подстраивается под размер текста + паддинги
      this.size = constraints.constrainSize(
        this.child.size.width + paddingX * 2,
        this.child.size.height + paddingY * 2,
      );
    } else {
      this.size = constraints.constrainSize(100, 40);
    }
  }

  public paint(displayList: DisplayList, absoluteOffset: Offset): void {
    // 1. Рисуем тело кнопки (прямоугольник)
    displayList.push({
      type: "drawRect",
      x: absoluteOffset.x,
      y: absoluteOffset.y,
      w: this.size.width,
      h: this.size.height,
      color: this.color,
    } as any);

    // 2. Рисуем ребенка (текст) поверх кнопки
    if (this.child) {
      const childOffset = new Offset(
        absoluteOffset.x + this.child.position.x,
        absoluteOffset.y + this.child.position.y,
      );
      this.child.paint(displayList, childOffset);
    }
  }
}
