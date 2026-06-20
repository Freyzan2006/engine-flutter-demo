// Абстрактный класс ключа
export abstract class Key {
  constructor(public readonly value: any) {}

  public equals(other: Key | null): boolean {
    if (!other) return false;
    return this.value === other.value;
  }
}

// Каноничная реализация ValueKey
export class ValueKey extends Key {}
