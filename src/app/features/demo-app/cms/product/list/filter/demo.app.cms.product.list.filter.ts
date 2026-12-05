import { Router } from "@angular/router";
import { rxResource } from "@angular/core/rxjs-interop";
import { Component, inject, linkedSignal, ResourceRef } from "@angular/core";
import { FieldTree, form, FormField, FormRoot } from "@angular/forms/signals";
import { Observable } from "rxjs";

import { ISearchForm } from "../../../../../shared/search-form/search.form.model";
import { DemoAppCmsProductFilterService } from "./demo.app.cms.product.list.filter.service";
import { DemoAppCmsProductListSortService } from "../demo.app.cms.product.list.sort.service";
import { DemoAppCmsProductFilterSearchService } from "./demo.app.cms.product.list.filter.search.service";
import { DemoAppCmsProductListPaginationService } from "../demo.app.cms.product.list.pagination.service";
import { DummyJsonProductService } from "../../../../../shared/external-api/dummyjson/dummyjson.product.service";
import { IProductCategory } from "../../../../../shared/external-api/dummyjson/model/product/product.category.model";

interface IProductFilterForm {
    category: string;
    sort: string;
}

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

    private readonly router: Router = inject(Router);
    private readonly searchService: DemoAppCmsProductFilterSearchService = inject(DemoAppCmsProductFilterSearchService);
    private readonly paginationService: DemoAppCmsProductListPaginationService = inject(DemoAppCmsProductListPaginationService);
    private readonly productService: DummyJsonProductService = inject(DummyJsonProductService);
    private readonly filterService: DemoAppCmsProductFilterService = inject(DemoAppCmsProductFilterService);
    private readonly sortService: DemoAppCmsProductListSortService = inject(DemoAppCmsProductListSortService);

    public readonly categoryResource: ResourceRef<IProductCategory[] | undefined> = rxResource({
        stream: () => this.fetchCategories()
    });
    public readonly filterModel = linkedSignal<IProductFilterForm>(() => ({
        category: this.filterService.filter.category() ?? "",
        sort: this.sortService.sort() ?? "",
    }));
    public readonly filterForm = form(this.filterModel);

    public selectCategoryFilter(category: string): void {
        this.router.navigate([], {
            queryParams: {
                searchText: undefined,
                category: category || undefined
            },
            queryParamsHandling: "merge"
        });
    }

    public selectRatingFilter(rating: string): void {
        const ratingMap = this.sortService.ratingToSortMap.get(rating);

        this.router.navigate([], {
            queryParams: {
                sortBy: ratingMap?.[0],
                order: ratingMap?.[1],
            },
            queryParamsHandling: "merge"
        });
    }

    private fetchCategories(): Observable<IProductCategory[]> {
        return this.productService.getCategories();
    }
}
