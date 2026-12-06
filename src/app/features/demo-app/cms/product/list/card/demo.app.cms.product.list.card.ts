import { Component, input } from "@angular/core";

import { IProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { DataDisplayTextComponent } from "../../../../../shared/data-display/text";
import { DataDisplayLinkComponent } from "../../../../../shared/data-display/link";
import { DataDisplayRating } from "../../../../../shared/data-display/rating/data.display.rating";
import { DataDisplayStockStatusComponent } from "../../display/stock-status/data.display.stock.status.component";
import { DataDisplayCurrencyComponent } from "../../../../../shared/data-display/currency/data.display.currency.component";

@Component({
    selector: "app-demo-app-cms-product-list-card",
    templateUrl: "./demo.app.cms.product.list.card.html",
    imports: [
        DataDisplayRating,
        DataDisplayTextComponent,
        DataDisplayLinkComponent,
        DataDisplayCurrencyComponent,
        DataDisplayStockStatusComponent,
    ],
})
export class DemoAppCmsProductListCard {
    public readonly product = input.required<IProductAdapter>();
}
