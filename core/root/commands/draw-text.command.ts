import type { BaseCommand } from "./base.command";

export type DrawTextCommand = BaseCommand<"drawText"> & {
  text: string;
  font: string;
  color: string;
};
