import type { BoxConstraints, Offset } from "../root/geometry";
import type { DisplayList } from "../root/types";

import { RenderNode } from "./nodes";

export class RenderText extends RenderNode {
  public static measureTextEx: (
    text: string,
    font: string,
  ) => Promise<{ width: number; height: number }>;

  public textWidth = 0;
  public textHeight = 16;

  // Меняем private на public
  constructor(
    public text: string,
    public color: string = "#ffffff",
    public fontSize: number = 16,
    public fontFamily: string = "Arial",
  ) {
    super();
  }

  public async prepareMetrics(): Promise<void> {
    const fontStr = `${this.fontSize}px ${this.fontFamily}`;
    if (RenderText.measureTextEx) {
      const metrics = await RenderText.measureTextEx(this.text, fontStr);
      this.textWidth = metrics.width;
      this.textHeight = metrics.height || this.fontSize;
    } else {
      this.textWidth = this.text.length * (this.fontSize * 0.6);
    }
  }

  public updateTextProperties(
    text: string,
    color: string,
    fontSize: number,
    fontFamily: string,
  ): void {
    this.text = text;
    this.color = color;
    this.fontSize = fontSize;
    this.fontFamily = fontFamily;
  }

  public layout(constraints: BoxConstraints): void {
    this.size = constraints.constrainSize(this.textWidth, this.textHeight);
  }

  public paint(displayList: DisplayList, absoluteOffset: Offset): void {
    const fontStr = `${this.fontSize}px ${this.fontFamily}`;

    displayList.push({
      type: "drawText",
      x: absoluteOffset.x,
      y: absoluteOffset.y + this.textHeight,
      text: this.text,
      color: this.color,
      font: fontStr,
    });
  }

  public override async precomputeMetrics(): Promise<void> {
    // Сначала прогреваем себя
    await this.prepareMetrics();
    // На всякий случай вызываем super, если у текста вдруг появятся дети (inline spans)
    await super.precomputeMetrics();
  }
}
