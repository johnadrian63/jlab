import { Component, model, ModelSignal } from "@angular/core";
import { CurrencyPipe, NgClass } from "@angular/common";

import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";

@Component({
    selector: "app-data-display-currency",
    templateUrl: "./data.display.currency.html",
    imports: [NgClass, CurrencyPipe]
})
export class DataDisplayCurrency extends DataDisplayAbstract {
    public readonly value: ModelSignal<number> = model<number>(0);
    public readonly currency: ModelSignal<string> = model<string>("PHP");

    public override accept<T>(visitor: IDataDisplayCurrency<T>): T {
        return visitor.visitCurrency(this);
    }
}

export interface IDataDisplayCurrency<T> extends IDataDisplayVisitor<T> {
    visitCurrency(component: DataDisplayCurrency): T;
}
