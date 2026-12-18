import { Component, model, ModelSignal } from "@angular/core";
import { NgClass } from "@angular/common";

import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";

@Component({
    selector: "app-data-display-text",
    templateUrl: "./data.display.text.html",
    styleUrl: "./data.display.text.css",
    imports: [NgClass]
})
export class DataDisplayText extends DataDisplayAbstract {
    public readonly text: ModelSignal<string | number> = model<string | number>("");

    public override accept<T>(visitor: IDataDisplayVisitor<T>): T {
        return visitor.visitText(this);
    }
}
