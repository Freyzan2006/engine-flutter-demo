// Типы команд для нашего аналога Impeller/Skia
import type { BaseCommand } from "./base.command";

export type DrawRectCommand = BaseCommand<"drawRect"> & {
  w: number;
  h: number;
  color: string;
};
