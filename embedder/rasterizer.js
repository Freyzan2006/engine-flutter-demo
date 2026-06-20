// embedder/rasterizer.ts
var paintPainters = {
  drawRect: (ctx, cmd) => {
    ctx.fillStyle = cmd.color || "#ff0000";
    ctx.fillRect(cmd.x, cmd.y, cmd.w, cmd.h);
  },
  drawText: (ctx, cmd) => {
    ctx.fillStyle = cmd.color || "#ffffff";
    ctx.font = cmd.font || "16px Arial";
    ctx.fillText(cmd.text, cmd.x, cmd.y);
  }
};
function initBrowserRasterizer() {
  const canvas = document.getElementById("flutter-viewport");
  if (!canvas) {
    console.error("[Embedder Error]: Холст flutter-viewport не найден!");
    return;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    console.error("[Embedder Error]: Не удалось получить 2D контекст канваса!");
    return;
  }
  window.rasterize = function(displayList) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    displayList.forEach((cmd, index) => {
      const painter = paintPainters[cmd.type];
      if (painter) {
        painter(ctx, cmd);
      } else {
        console.warn(`[Impeller Warning]: Неизвестная команда отрисовки на индексе ${index}:`, cmd.type);
      }
    });
  };
  console.log("[Embedder]: Графический бэкенд рендеринга успешно подключен.");
}
initBrowserRasterizer();
