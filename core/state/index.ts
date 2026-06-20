import type { StatefulElement } from "../elements";
import type { StatefulWidget, Widget } from "../widgets";

// 1. Абстрактный класс самого Состояния
export abstract class State<T extends StatefulWidget> {
  // Элемент, к которому привязано это состояние.
  // Через него работает setState -> markNeedsBuild
  public _element!: StatefulElement;

  // Удобный геттер для получения текущего чертежа виджета (как во Flutter)
  public get widget(): T {
    return this._element.widget as T;
  }

  public abstract build(): Widget;

  /**
   * Изменяет мутабельный стейт и помечает элемент как грязный
   */
  protected setState(fn: () => void): void {
    fn(); // Выполняем мутацию данных пользователя
    this._element.markNeedsBuild(); // Триггерим пересборку кадра
  }
}
