import { inject, Injectable } from "@angular/core";
import { lastValueFrom } from "rxjs";

import { TableBuilderService } from "../../../../../shared/table-builder";
import { IProductCategoryAdapter, ProductCategoryAdapter } from "../demo.app.cms.post.category.adapter";
import { DummyJsonProductService } from "../../../../../shared/external-api/dummyjson/dummyjson.product.service";
import { DemoAppCmsProductCategoryTableBuilderPaginationService } from "./demo.app.cms.product.category.table.builder.pagination.service";

@Injectable()
export class DemoAppCmsProductCategoryTableBuilderService extends TableBuilderService {
    private readonly productService: DummyJsonProductService = inject<DummyJsonProductService>(DummyJsonProductService);
    private readonly tableBuilderPaginationService: DemoAppCmsProductCategoryTableBuilderPaginationService = inject<DemoAppCmsProductCategoryTableBuilderPaginationService>(DemoAppCmsProductCategoryTableBuilderPaginationService);

    public override init(): void {
        // initialize logic here
    }

    public override async getData(): Promise<IProductCategoryAdapter[]> {
        try {
            this.setLoading(true);

            const request = this.productService.getCategories();
            const result = await lastValueFrom(request);

            this.tableBuilderPaginationService.setCount(result.length);

            const products: IProductCategoryAdapter[] = [];

            for (let tag of result) {
                products.push(new ProductCategoryAdapter(tag));
            }

            return products;
        } catch (error) {
            console.error("error", error);
            return []
        } finally {
            this.setLoading(false);
        }
    }

    public override reset(): void {
        // cleanup logic here
    }
}
