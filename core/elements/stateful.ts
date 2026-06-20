import type { State } from "../state";
import { StatefulWidget, Widget } from "../widgets";
import { Element } from "./base";

// 3. Долгоживущий элемент, который держит State и RenderNode в памяти
export class StatefulElement extends Element {
  public state: State<StatefulWidget>;
  private childElement!: Element;

  constructor(widget: StatefulWidget) {
    super(widget);
    // Ровно один раз при создании элемента инициализируем пользовательский State
    this.state = widget.createState();
    this.state._element = this; // Связываем состояние с элементом взаимно
  }

  public mount(): void {
    // 1. Вызываем пользовательский build() из класса State
    const builtWidget = this.state.build();

    // 2. Создаем и монтируем дочернее поддерево
    this.childElement = builtWidget.createElement();
    this.childElement.mount();

    // 3. Прокидываем рендер-ноду ребенка себе.
    // Сами по себе Stateful-виджеты не имеют своей рендер-ноды, они сквозные (как StatelessWidget)
    this.renderNode = this.childElement.renderNode;
    this.isDirty = false;
  }

  public update(newWidget: Widget): void {
    this.widget = newWidget; // Обновляем конфигурационный чертеж виджета
    this.rebuild();
  }

  /**
   * Метод пересборки элемента при вызове setState или обновлении родителя
   */
  public rebuild(): void {
    const builtWidget = this.state.build();

    if (Widget.canUpdate(this.childElement.widget, builtWidget)) {
      this.childElement.update(builtWidget);
    } else {
      this.childElement = builtWidget.createElement();
      this.childElement.mount();
    }

    this.renderNode = this.childElement.renderNode;
    this.isDirty = false;
  }
}
