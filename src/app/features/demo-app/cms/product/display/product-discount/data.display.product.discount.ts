import { Component, computed, model, ModelSignal } from "@angular/core";

import { IDataDisplayVisitor } from "../../../../../shared/data-display/data.display.visitor.interface";
import { DataDisplayAbstractComponent } from "../../../../../shared/data-display/data.display.abstract.component";
import { DataDisplayCurrencyComponent } from "../../../../../shared/data-display/currency/data.display.currency.component";

@Component({
    selector: "app-data-display-product-discount",
    templateUrl: "./data.display.product.discount.html",
    imports: [DataDisplayCurrencyComponent],
})
export class DataDisplayProductDiscount extends DataDisplayAbstractComponent {
    public readonly price: ModelSignal<number> = model<number>(0);
    public readonly currency: ModelSignal<string> = model<string>("PHP");
    public readonly discount: ModelSignal<number> = model<number>(0);
    public readonly discountedPrice = computed(() => {
        return this.price() - (this.price() * this.discount() / 100);;
    });

    public override accept<T>(visitor: IDataDisplayProductDiscount<T>): T {
        return visitor.visitProductDiscount(this);
    }
}

export interface IDataDisplayProductDiscount<T> extends IDataDisplayVisitor<T> {
    visitProductDiscount(component: DataDisplayProductDiscount): T;
}
