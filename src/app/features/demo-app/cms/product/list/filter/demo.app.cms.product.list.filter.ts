import { Component, inject } from "@angular/core";
import { FieldTree, FormField, FormRoot } from "@angular/forms/signals";

import { ISearchForm } from "../../../../../shared/search-form/search.form.model";
import { DemoAppCmsProductFilterSearchService } from "./demo.app.cms.product.list.filter.search.service";
import { DemoAppCmsProductListPaginationService } from "../demo.app.cms.product.list.pagination.service";

@Component({
    selector: "app-demo-app-cms-product-list-filter",
    templateUrl: "./demo.app.cms.product.list.filter.html",
    host: {
        class: "block"
    },
    imports: [FormRoot, FormField],
})
export class DemoAppCmsProductListFilter {

    public get searchForm(): FieldTree<ISearchForm> {
        return this.searchService.searchForm;
    }

    public get count(): number {
        return this.paginationService.count;
    }

    private readonly searchService: DemoAppCmsProductFilterSearchService = inject(DemoAppCmsProductFilterSearchService);
    private readonly paginationService: DemoAppCmsProductListPaginationService = inject(DemoAppCmsProductListPaginationService);

}
