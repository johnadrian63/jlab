import { Component, input } from "@angular/core";

import { IProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { DataDisplayText } from "../../../../../shared/data-display/text";
import { DataDisplayLink } from "../../../../../shared/data-display/link";
import { DataDisplayRating } from "../../../../../shared/data-display/rating/data.display.rating";
import { DataDisplayCurrency } from "../../../../../shared/data-display/currency/data.display.currency";
import { DataDisplayStockStatusComponent } from "../../display/stock-status/data.display.stock.status.component";

@Component({
    selector: "app-demo-app-cms-product-list-card",
    templateUrl: "./demo.app.cms.product.list.card.html",
    imports: [
        DataDisplayRating,
        DataDisplayText,
        DataDisplayLink,
        DataDisplayCurrency,
        DataDisplayStockStatusComponent,
    ],
})
export class DemoAppCmsProductListCard {
    public readonly product = input.required<IProductAdapter>();
}
