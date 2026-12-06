import { computed, inject, Injectable, resource, ResourceRef, Signal } from "@angular/core";
import { lastValueFrom } from "rxjs";

import { IProductAdapter, ProductAdapter } from "../demo.app.cms.product.model.adapter";
import { DemoAppCmsProductListSortService } from "./demo.app.cms.product.list.sort.service";
import { DemoAppCmsProductFilterService } from "./filter/demo.app.cms.product.list.filter.service";
import { DemoAppCmsProductListPaginationService } from "./demo.app.cms.product.list.pagination.service";
import { DummyJsonProductService } from "../../../../shared/external-api/dummyjson/dummyjson.product.service";
import { DemoAppCmsProductFilterSearchService } from "./filter/demo.app.cms.product.list.filter.search.service";
import { DataCollatorPagedService, IDataCollatorPaged, toPaged } from "../../../../shared/data-collator/data.collator.paged.service";
import { DemoAppCmsProductListDataFactory, DemoAppCmsProductListDataHandlerVisitor, IProductListResourceParam } from "./demo.app.cms.product.list.adapter";

@Injectable()
export class DemoAppCmsProductListService extends DataCollatorPagedService<IProductAdapter> {

    public override count: Signal<number> = computed(() => {
        return this.value?.count ?? 0;
    });

    protected override resource: ResourceRef<IDataCollatorPaged<IProductAdapter> | undefined> = resource({
        params: () => {
            return {
                limit: this.paginationService.pageSize,
                skip: this.paginationService.page,
                sortBy: this.sortService.sortBy,
                order: this.sortService.order,
                q: this.searchService.searchText,
                category: this.filterService.filter.category() ?? ""
            };
        },
        loader: ({ params }) => this.fetchData(params)
    });

    private readonly productService: DummyJsonProductService = inject(DummyJsonProductService);
    private readonly filterService: DemoAppCmsProductFilterService = inject(DemoAppCmsProductFilterService);
    private readonly searchService: DemoAppCmsProductFilterSearchService = inject(DemoAppCmsProductFilterSearchService);
    private readonly paginationService: DemoAppCmsProductListPaginationService = inject(DemoAppCmsProductListPaginationService);
    private readonly sortService: DemoAppCmsProductListSortService = inject(DemoAppCmsProductListSortService);

    constructor() {
        super();

        this.paginationService.bindCount(this.count);
    }

    public async fetchData(param: IProductListResourceParam): Promise<IDataCollatorPaged<IProductAdapter> | undefined> {
        const visitor = DemoAppCmsProductListDataFactory.create(param);
        const request = visitor.accept(new DemoAppCmsProductListDataHandlerVisitor(this.productService));
        const result = await lastValueFrom(request);
        const products: IProductAdapter[] = [];

        for (let recipe of result.products) {
            products.push(new ProductAdapter(recipe));
        }

        return toPaged(products, result.total);
    }

    public override reset(): void {
        // do nothing
    }
}
