// app.ts
import { Center, Container, StatelessWidget, Widget } from "../core/widgets";

import { Colors } from "../dx";
import { Counter } from "./widgets/counter";

export class App extends StatelessWidget {
  public override build(): Widget {
    return new Center({
      child: new Container({
        width: 500,
        height: 500,
        color: Colors.black,
        child: new Center({
          child: new Counter(),
        }),
      }),
    });
  }
}
