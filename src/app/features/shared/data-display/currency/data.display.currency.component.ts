import { Component, model, ModelSignal } from "@angular/core";
import { CurrencyPipe, NgClass } from "@angular/common";

import { IDataDisplayVisitor } from "../data.display.visitor.interface";
import { DataDisplayAbstractComponent } from "../data.display.abstract.component";

@Component({
    selector: "app-data-display-currency",
    templateUrl: "./data.display.currency.component.html",
    imports: [NgClass, CurrencyPipe]
})
export class DataDisplayCurrencyComponent extends DataDisplayAbstractComponent {
    public readonly value: ModelSignal<number> = model<number>(0);
    public readonly currency: ModelSignal<string> = model<string>("PHP");

    public override accept<T>(visitor: IDataDisplayCurrency<T>): T {
        return visitor.visitCurrency(this);
    }
}

export interface IDataDisplayCurrency<T> extends IDataDisplayVisitor<T> {
    visitCurrency(component: DataDisplayCurrencyComponent): T;
}
