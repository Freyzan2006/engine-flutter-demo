import type { DisplayList, RenderCommand } from "../core/root/types";

declare global {
  interface Window {
    rasterize: (displayList: DisplayList) => void;
  }
}

type ExtractCommand<T, Type extends string> = T extends { type: Type }
  ? T
  : never;

type PaintPainters = {
  [K in RenderCommand["type"]]: PaintPainter<K>;
};

type PaintPainter<K extends RenderCommand["type"]> = (
  ctx: CanvasRenderingContext2D,
  cmd: ExtractCommand<RenderCommand, K>,
) => void;

const paintPainters: PaintPainters = {
  drawRect: (ctx, cmd) => {
    ctx.fillStyle = cmd.color || "#ff0000";
    ctx.fillRect(cmd.x, cmd.y, cmd.w, cmd.h);
  },

  drawText: (ctx, cmd) => {
    ctx.fillStyle = cmd.color || "#ffffff";
    ctx.font = cmd.font || "16px Arial";
    ctx.fillText(cmd.text, cmd.x, cmd.y);
  },
};

function initBrowserRasterizer(): void {
  const canvas = document.getElementById(
    "flutter-viewport",
  ) as HTMLCanvasElement | null;

  if (!canvas) {
    console.error("[Embedder Error]: Холст flutter-viewport не найден!");
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.error("[Embedder Error]: Не удалось получить 2D контекст канваса!");
    return;
  }

  window.rasterize = function (displayList: DisplayList): void {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    displayList.forEach((cmd: RenderCommand, index: number) => {
      // Приводим функцию к абстрактному типу, способному принять любой RenderCommand.
      // Это абсолютно безопасно, так как мы маппим типы 1 к 1.
      const painter = paintPainters[cmd.type] as (
        ctx: CanvasRenderingContext2D,
        command: RenderCommand,
      ) => void;

      if (painter) {
        painter(ctx, cmd);
      } else {
        console.warn(
          `[Impeller Warning]: Неизвестная команда отрисовки на индексе ${index}:`,
          cmd.type,
        );
      }
    });
  };

  console.log("[Embedder]: Графический бэкенд рендеринга успешно подключен.");
}

initBrowserRasterizer();
