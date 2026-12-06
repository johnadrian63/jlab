import { Component, input } from "@angular/core";
import { CurrencyPipe } from "@angular/common";

import { DataDisplayTextComponent } from "../../../../../shared/data-display/text";
import { DataDisplayLinkComponent } from "../../../../../shared/data-display/link";
import { DataDisplayRating } from "../../../../../shared/data-display/rating/data.display.rating";
import { IProduct } from '../../../../../shared/external-api/dummyjson/model/product/product.model';
import { DataDisplayStockStatusComponent } from "../../display/stock-status/data.display.stock.status.component";

@Component({
    selector: "app-demo-app-cms-product-list-card",
    templateUrl: "./demo.app.cms.product.list.card.html",
    imports: [
        CurrencyPipe,
        DataDisplayTextComponent,
        DataDisplayRating,
        DataDisplayLinkComponent,
        DataDisplayStockStatusComponent
    ],
})
export class DemoAppCmsProductListCard {
    public readonly product = input.required<IProduct>();
}
