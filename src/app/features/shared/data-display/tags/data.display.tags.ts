import { Component, model, ModelSignal } from "@angular/core";

import { DataDisplayTextComponent } from "../text";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";
import { DataDisplayAbstractComponent } from "../data.display.abstract.component";

@Component({
    selector: "app-data-display-tags",
    templateUrl: "./data.display.tags.html",
    imports: [DataDisplayTextComponent]
})
export class DataDisplayTags extends DataDisplayAbstractComponent {
    public readonly tags: ModelSignal<string[]> = model.required<string[]>();
    public override classes: string = "border border-gray-300 inline-flex  px-2 py-1 rounded-3xl mr-1 mb-1 text-xs";

    public override accept<T>(visitor: IDataDisplayTagsVisitor<T>): T {
        return visitor.visitTags(this);
    }
}

export interface IDataDisplayTagsVisitor<T> extends IDataDisplayVisitor<T> {
    visitTags(component: DataDisplayTags): T;
}
