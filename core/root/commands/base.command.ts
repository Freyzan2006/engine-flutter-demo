export type BaseCommand<T extends string> = {
  type: T;
  x: number;
  y: number;
};
