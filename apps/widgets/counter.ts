import { State } from "../../core/state";
import {
  Button,
  Container,
  StatefulWidget,
  Text,
  Widget,
} from "../../core/widgets";
import { Column } from "../../core/widgets/column";
import { Colors } from "../../dx";

// 2. Изолированный StatefulWidget, инкапсулирующий состояние кликов
export class Counter extends StatefulWidget {
  public override createState(): State<Counter> {
    return new CounterState();
  }
}

class CounterState extends State<Counter> {
  private counter: number = 0;

  public override build(): Widget {
    return new Column({
      children: [
        new Text(`Вы нажали на кнопку: ${this.counter} раз`, {
          fontSize: 24,
          color: Colors.white,
        }),

        new Container({ width: 1, height: 30, color: "transparent" }), // Спейсер

        new Button({
          color: Colors.green,
          child: new Text("УВЕЛИЧИТЬ СЧЕТЧИК", {
            fontSize: 18,
            color: Colors.white,
          }),
          onPressed: () => {
            this.setState(() => {
              this.counter++;
            });
          },
        }),
      ],
    });
  }
}
