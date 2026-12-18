import {
    Component,
    model,
    ModelSignal
} from "@angular/core";

import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";

@Component({
    selector: "app-data-display-date-time",
    templateUrl: "./data.display.date.time.html",
})
export class DataDisplayDateTime extends DataDisplayAbstract {
    public readonly value: ModelSignal<string> = model<string>("");

    public override accept<T>(visitor: IDataDisplayVisitor<T>): T {
        return visitor.visitDateTime(this);
    }
}
