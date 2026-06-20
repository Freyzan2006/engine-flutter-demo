// core/root/text-provider.ts
import type { Page } from "playwright";
import { RenderText } from "../render/render-text";

export class TextMeasurementProvider {
  constructor(private page: Page) {}

  public init(): void {
    RenderText.measureTextEx = async (text: string, font: string) => {
      return await this.page.evaluate(
        ([t, f]) => {
          const canvas = document.getElementById(
            "flutter-viewport",
          ) as HTMLCanvasElement;
          const ctx = canvas.getContext("2d")!;
          ctx.font = f;
          const metrics = ctx.measureText(t);
          return {
            width: metrics.width,
            height: parseInt(f) || 16,
          };
        },
        [text, font],
      );
    };
  }
}
