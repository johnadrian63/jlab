import { Component, model, ModelSignal, OnInit } from "@angular/core";
import { NgClass } from "@angular/common";

import { IDataDisplayVisitor } from "../../../../../shared/data-display/data.display.visitor.interface";
import { DataDisplayAbstractComponent } from "../../../../../shared/data-display/data.display.abstract.component";

@Component({
    selector: "app-data-display-stock-status",
    templateUrl: "./data.display.stock.status.component.html",
    imports: [NgClass],
})
export class DataDisplayStockStatusComponent extends DataDisplayAbstractComponent implements OnInit {
    public readonly status: ModelSignal<string> = model<string>("");

    private readonly statusMapper = new Map<string, string>([
        ["In Stock", "border-green-500 bg-green-100 text-green-700"],
        ["Low Stock", "border-amber-500 bg-amber-100 text-amber-700"],
        ["Out of Stock", "border-red-500 bg-red-100 text-red-700"],
    ]);

    public ngOnInit(): void {
        const statusClass = this.statusMapper.get(this.status());

        if (statusClass) {
            this.classes += statusClass;
        }
    }

    public override accept<T>(visitor: IDataDisplayStockStatus<T>): T {
        return visitor.visitStockStatus(this);
    }
}

export interface IDataDisplayStockStatus<T> extends IDataDisplayVisitor<T> {
    visitStockStatus(component: DataDisplayStockStatusComponent): T;
}
