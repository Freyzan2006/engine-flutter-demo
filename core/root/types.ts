import type { DrawRectCommand, DrawTextCommand } from "./commands";

export type RenderCommand = DrawRectCommand | DrawTextCommand;
export type DisplayList = RenderCommand[];
