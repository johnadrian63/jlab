import {
    Component,
    model,
    ModelSignal
} from "@angular/core";

import { ITableBuilderHeaderCellData } from "../../../model";
import { DataDisplayAbstract } from "../../../../data-display/data.display.abstract";
import { IDataDisplayVisitor } from "../../../../data-display/data.display.visitor.interface";

@Component({
    selector: "app-table-builder-data-display-header",
    templateUrl: "./table.builder.data.display.header.component.html"
})
export class TableBuilderDataDisplayHeaderComponent extends DataDisplayAbstract {
    public readonly column: ModelSignal<ITableBuilderHeaderCellData> = model.required<ITableBuilderHeaderCellData>();

    public override accept<T>(visitor: ITableBuilderDataDisplayHeaderVisitor<T>): T {
        return visitor.visitHeader(this);
    }
}

export interface ITableBuilderDataDisplayHeaderVisitor<T> extends IDataDisplayVisitor<T> {
    visitHeader(component: TableBuilderDataDisplayHeaderComponent): T;
}
