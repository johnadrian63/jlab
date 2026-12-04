import { computed, inject, Injectable, resource, ResourceRef, Signal } from "@angular/core";
import { lastValueFrom } from "rxjs";

import { ProductAdapter } from "../demo.app.cms.product.model.adapter";
import { IProductListResourceParam } from "./demo.app.cms.product.list.adapter";
import { DemoAppCmsProductListPaginationService } from "./demo.app.cms.product.list.pagination.service";
import { DummyJsonProductService } from "../../../../shared/external-api/dummyjson/dummyjson.product.service";
import { IProductDefaultFilter } from "../../../../shared/external-api/dummyjson/model/product/product.filter.model";
import { DataCollatorPagedService, IDataCollatorPaged, toPaged } from "../../../../shared/data-collator/data.collator.paged.service";

@Injectable()
export class DemoAppCmsProductListService extends DataCollatorPagedService<ProductAdapter> {

    public override count: Signal<number> = computed(() => {
        console.log(this.value, "ESADASD");
        return this.value?.count ?? 0;
    });

    protected override resource: ResourceRef<IDataCollatorPaged<ProductAdapter> | undefined> = resource({
        params: () => {
            return {
                limit: this.paginationService.pageSize,
                skip: this.paginationService.page,
                q: ""
            };
        },
        loader: ({ params }) => this.fetchData(params)
    });

    private readonly productService: DummyJsonProductService = inject(DummyJsonProductService);
    private readonly paginationService: DemoAppCmsProductListPaginationService = inject(DemoAppCmsProductListPaginationService);

    constructor() {
        super();

        this.paginationService.bindCount(this.count);
    }

    public async fetchData(param: IProductListResourceParam): Promise<IDataCollatorPaged<ProductAdapter> | undefined> {
        const { ...filter } = param;

        const defaultFilter: IProductDefaultFilter = filter;

        const result = await lastValueFrom(this.productService.getProducts(defaultFilter));

        const products: ProductAdapter[] = [];

        for (let recipe of result.products) {
            products.push(new ProductAdapter(recipe));
        }

        return toPaged(products, result.total);
    }

    public override reset(): void {
        // do nothing
    }
}
