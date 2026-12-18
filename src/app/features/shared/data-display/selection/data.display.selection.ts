import {
    Component,
    model,
    ModelSignal,
} from "@angular/core";
import { MatCheckboxChange } from "@angular/material/checkbox";

import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";
import { TableBuilderSelectionService } from "../../table-builder/service";
import { DataDisplayCheckboxComponent } from "../checkbox/data.display.checkbox";

@Component({
    selector: "app-data-display-selection",
    templateUrl: "./data.display.selection.html",
    imports: [
        DataDisplayCheckboxComponent
    ]
})
export class DataDisplaySelection extends DataDisplayAbstract {
    public readonly id: ModelSignal<string> = model<string>("");

    public get checked(): boolean {
        return this.tableBuilderSelectionService.isSelected(this.id());
    }

    constructor(
        private readonly tableBuilderSelectionService: TableBuilderSelectionService
    ) {
        super();
    }

    public select(selected: boolean): void {
        this.tableBuilderSelectionService.select([this.id()], selected);
    }

    public handleSelect(checkbox: MatCheckboxChange): void {
        this.select(checkbox.checked);
    }

    public override accept<T>(visitor: IDataDisplayVisitor<T>): T {
        return visitor.visitSelection(this);
    }
}
