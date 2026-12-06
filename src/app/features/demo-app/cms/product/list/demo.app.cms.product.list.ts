import { Component, inject } from "@angular/core";
import { PageEvent } from "@angular/material/paginator";

import { IProductAdapter } from "../demo.app.cms.product.model.adapter";
import { DemoAppCmsProductListCard } from "./card/demo.app.cms.product.list.card";
import { DemoAppCmsProductListService } from "./demo.app.cms.product.list.service";
import { DemoAppCmsProductListFilter } from "./filter/demo.app.cms.product.list.filter";
import { DemoAppCmsProductListSortService } from "./demo.app.cms.product.list.sort.service";
import { DemoAppCmsProductListSkeleton } from "./skeleton/demo.app.cms.product.list.skeleton";
import { DemoAppCmsProductFilterService } from "./filter/demo.app.cms.product.list.filter.service";
import { DemoAppCmsProductListPaginationService } from "./demo.app.cms.product.list.pagination.service";
import { PageSizeOptions, UiPaginatorComponent } from "../../../../shared/ui/paginator/ui.paginator.component";
import { DemoAppCmsProductFilterSearchService } from "./filter/demo.app.cms.product.list.filter.search.service";

@Component({
    selector: "app-demo-app-cms-product-list",
    templateUrl: "./demo.app.cms.product.list.html",
    imports: [
        UiPaginatorComponent,
        DemoAppCmsProductListCard,
        DemoAppCmsProductListFilter,
        DemoAppCmsProductListSkeleton,
    ],
    providers: [
        DemoAppCmsProductListService,
        DemoAppCmsProductListPaginationService,
        DemoAppCmsProductFilterSearchService,
        DemoAppCmsProductFilterService,
        DemoAppCmsProductListSortService,
    ],
})
export class DemoAppCmsProductList {

    public get products(): IProductAdapter[] {
        return this.productListService.items;
    }

    public get isLoading(): boolean {
        return this.productListService.isLoading();
    }

    public get page(): number {
        return this.paginationService.page;
    }

    public get pageSize(): number {
        return this.paginationService.pageSize;
    }

    public get pageSizeOptions(): Array<PageSizeOptions> {
        return this.paginationService.pageSizeOptions;
    }

    public get count(): number {
        return this.paginationService.count;
    }

    private readonly productListService: DemoAppCmsProductListService = inject(DemoAppCmsProductListService);
    private readonly paginationService: DemoAppCmsProductListPaginationService = inject(DemoAppCmsProductListPaginationService);

    public handlePageChanged(pageEvent: PageEvent): void {
        this.paginationService.setPaging(pageEvent.pageIndex, pageEvent.pageSize);
    }
}
