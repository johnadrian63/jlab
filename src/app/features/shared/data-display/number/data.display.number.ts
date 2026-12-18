import {
    Component,
    model,
    ModelSignal,
} from "@angular/core";

import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";

@Component({
    selector: "app-data-display-number",
    templateUrl: "./data.display.number.html"
})
export class DataDisplayNumber extends DataDisplayAbstract {
    public readonly value: ModelSignal<number> = model<number>(0);

    public override accept<T>(visitor: IDataDisplayVisitor<T>): T {
        return visitor.visitNumber(this);
    }
}
