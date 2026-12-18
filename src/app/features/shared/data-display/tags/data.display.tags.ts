import { Component, model, ModelSignal } from "@angular/core";

import { DataDisplayText } from "../text";
import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";

@Component({
    selector: "app-data-display-tags",
    templateUrl: "./data.display.tags.html",
    imports: [DataDisplayText]
})
export class DataDisplayTags extends DataDisplayAbstract {
    public readonly tags: ModelSignal<string[]> = model.required<string[]>();
    public override classes: string = "border border-gray-300 inline-flex  px-2 py-1 rounded mr-1 mb-1 text-xs";

    public override accept<T>(visitor: IDataDisplayTagsVisitor<T>): T {
        return visitor.visitTags(this);
    }
}

export interface IDataDisplayTagsVisitor<T> extends IDataDisplayVisitor<T> {
    visitTags(component: DataDisplayTags): T;
}
