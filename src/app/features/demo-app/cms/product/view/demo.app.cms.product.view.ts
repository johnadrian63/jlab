import { Component, inject } from "@angular/core";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";
import { CurrencyPipe } from "@angular/common";

import { ProductAdapter } from "../demo.app.cms.product.model.adapter";
import { DataDisplayTextComponent } from "../../../../shared/data-display/text";
import { DataDisplayLinkComponent } from "../../../../shared/data-display/link";
import { DemoAppCmsProductGallery } from "../gallery/demo.app.cms.product.gallery";
import { DemoAppCmsProductViewService } from "./demo.app.cms.product.view.service";
import { DataDisplayThumbnailComponent } from "../../../../shared/data-display/thumbnail";
import { DemoAppCmsProductViewSkeleton } from "./skeleton/demo.app.cms.product.view.skeleton";
import { DataDisplayRating } from "../../../../shared/data-display/rating/data.display.rating";
import { DataDisplayStockStatusComponent } from "../display/stock-status/data.display.stock.status.component";

@Component({
    selector: "app-demo-app-cms-product-view",
    templateUrl: "./demo.app.cms.product.view.html",
    imports: [
        // FaIconComponent,
        DataDisplayTextComponent,
        DemoAppCmsProductViewSkeleton,
        DataDisplayLinkComponent,
        CurrencyPipe,
        DataDisplayRating,
        DataDisplayThumbnailComponent,
        DataDisplayStockStatusComponent,
        DemoAppCmsProductGallery
    ],
    providers: [
        DemoAppCmsProductViewService
    ]
})
export class DemoAppCmsProductView {

    public get product(): ProductAdapter | undefined {
        return this.productViewService.value;
    }

    public get error(): Error | undefined {
        return this.productViewService.error();
    }

    public get isLoading(): boolean {
        return this.productViewService.isLoading();
    }

    public readonly backIcon = faArrowLeftLong;

    private readonly productViewService: DemoAppCmsProductViewService = inject(DemoAppCmsProductViewService);
}
