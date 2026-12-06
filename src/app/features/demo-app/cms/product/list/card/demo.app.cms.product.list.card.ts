import { Component, input } from "@angular/core";

import { DataDisplayTextComponent } from "../../../../../shared/data-display/text";
import { DataDisplayLinkComponent } from "../../../../../shared/data-display/link";
import { DataDisplayRating } from "../../../../../shared/data-display/rating/data.display.rating";
import { IProduct } from '../../../../../shared/external-api/dummyjson/model/product/product.model';
import { DataDisplayProductDiscount } from "../../display/product-discount/data.display.product.discount";
import { DataDisplayStockStatusComponent } from "../../display/stock-status/data.display.stock.status.component";
import { DataDisplayCurrencyComponent } from "../../../../../shared/data-display/currency/data.display.currency.component";

@Component({
    selector: "app-demo-app-cms-product-list-card",
    templateUrl: "./demo.app.cms.product.list.card.html",
    imports: [
        DataDisplayTextComponent,
        DataDisplayRating,
        DataDisplayLinkComponent,
        DataDisplayStockStatusComponent,
        DataDisplayProductDiscount,
        DataDisplayCurrencyComponent
    ],
})
export class DemoAppCmsProductListCard {
    public readonly product = input.required<IProduct>();
}
