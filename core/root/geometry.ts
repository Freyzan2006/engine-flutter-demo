export class Size {
  constructor(
    public width: number,
    public height: number,
  ) {}
}

export class Offset {
  constructor(
    public x: number,
    public y: number,
  ) {}
}

export class BoxConstraints {
  constructor(
    public minWidth: number,
    public maxWidth: number,
    public minHeight: number,
    public maxHeight: number,
  ) {}

  public constrainSize(width: number, height: number): Size {
    const w = Math.max(this.minWidth, Math.min(width, this.maxWidth));
    const h = Math.max(this.minHeight, Math.min(height, this.maxHeight));
    return new Size(w, h);
  }
}
