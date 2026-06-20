// core/root/gesture-processor.ts
import type { Page } from "playwright";
import {
  RenderNode,
  RenderObjectWithChildMixin,
  RenderBoxContainerDefaultsMixin,
} from "../render/nodes";
import { RenderButton } from "../render";
import { Offset } from "./geometry";
import { logger } from "../common";

export class GestureProcessor {
  constructor(
    private page: Page,
    private getRootNode: () => RenderNode | null,
  ) {}

  public init(): void {
    this.page.exposeFunction("onCanvasClick", (x: number, y: number) => {
      const rootNode = this.getRootNode();
      if (rootNode) {
        this.dispatchClick(rootNode, new Offset(x, y), new Offset(0, 0));
      }
    });

    this.page.evaluate(() => {
      const canvas = document.getElementById("flutter-viewport")!;
      canvas.addEventListener("click", (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        (window as any).onCanvasClick(x, y);
      });
    });
  }

  private dispatchClick(
    node: RenderNode | null,
    clickOffset: Offset,
    currentAbsoluteOffset: Offset,
  ): boolean {
    if (!node) return false;

    const nodeAbsoluteOffset = new Offset(
      currentAbsoluteOffset.x + node.position.x,
      currentAbsoluteOffset.y + node.position.y,
    );

    if (node instanceof RenderButton) {
      if (node.isHit(clickOffset, nodeAbsoluteOffset)) {
        logger.info(
          `[Hit Test]: Попадание! Кнопка ${node.constructor.name} обрабатывает клик.`,
        );
        node.onPressed();
        return true;
      }
    }

    if (node instanceof RenderObjectWithChildMixin && node.child) {
      if (this.dispatchClick(node.child, clickOffset, nodeAbsoluteOffset))
        return true;
    } else if (node instanceof RenderBoxContainerDefaultsMixin) {
      for (let i = node.children.length - 1; i >= 0; i--) {
        if (
          this.dispatchClick(node.children[i], clickOffset, nodeAbsoluteOffset)
        )
          return true;
      }
    }

    return false;
  }
}
