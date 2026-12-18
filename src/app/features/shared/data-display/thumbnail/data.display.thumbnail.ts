import { Component, model, ModelSignal } from "@angular/core";
import { NgClass } from "@angular/common";

import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";

@Component({
    selector: "app-data-display-thumbnail",
    templateUrl: "./data.display.thumbnail.html",
    imports: [NgClass]
})
export class DataDisplayThumbnail extends DataDisplayAbstract {
    public readonly url: ModelSignal<string> = model<string>("");
    public readonly width: ModelSignal<string> = model<string>("");
    public readonly height: ModelSignal<string> = model<string>("");

    public accept<T>(visitor: IDataDisplayVisitor<T>): T {
        return visitor.visitThumbnail(this);
    }
}
