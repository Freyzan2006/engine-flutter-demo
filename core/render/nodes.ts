// core/render/nodes.ts
import { BoxConstraints, Offset, Size } from "../root/geometry";
import type { DisplayList } from "../root/types";

export abstract class RenderNode {
  public size: Size = new Size(0, 0);
  public position: Offset = new Offset(0, 0);

  public abstract layout(constraints: BoxConstraints): void;
  public abstract paint(displayList: DisplayList, absoluteOffset: Offset): void;

  public async precomputeMetrics(): Promise<void> {
    if (this instanceof RenderObjectWithChildMixin && this.child) {
      await this.child.precomputeMetrics();
    } else if (this instanceof RenderBoxContainerDefaultsMixin) {
      for (const child of this.children) {
        await child.precomputeMetrics();
      }
    }
  }
}

// ==========================================
// 1. КОНТРАКТ ДЛЯ ОДИНОЧНЫХ ДЕТЕЙ (Single Child)
// ==========================================
export abstract class RenderObjectWithChildMixin extends RenderNode {
  // Элементы (CenterElement, ContainerElement) будут мутировать это поле
  public child: RenderNode | null = null;
}

// ==========================================
// 2. КОНТРАКТ ДЛЯ МНОЖЕСТВА ДЕТЕЙ (Multi Child)
// ==========================================
export abstract class RenderBoxContainerDefaultsMixin extends RenderNode {
  // Элементы (ColumnElement, RowElement) будут управлять этим массивом
  public children: RenderNode[] = [];
}

// Переписываем вашу корневую ноду, наследуясь от Single-Child контракта
export class RenderRootNode extends RenderObjectWithChildMixin {
  constructor(child: RenderNode | null = null) {
    super();
    this.child = child;
  }

  public layout(constraints: BoxConstraints): void {
    if (this.child) {
      this.child.layout(constraints);
      this.size = this.child.size;
    } else {
      this.size = new Size(0, 0);
    }
  }

  public paint(displayList: DisplayList, absoluteOffset: Offset): void {
    if (this.child) {
      this.child.paint(displayList, absoluteOffset);
    }
  }
}
