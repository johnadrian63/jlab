import { DestroyRef, inject, Injectable } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { lastValueFrom, skip } from "rxjs";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";

import { TableBuilderService } from "../../../../../shared/table-builder";
import { IProductAdapter, ProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { DemoAppCmsProductFilterService } from "../../list/filter/demo.app.cms.product.list.filter.service";
import { DemoAppCmsProductTableBuilderSortService } from "./demo.app.cms.product.table.builder.sort.service";
import { DummyJsonProductService } from "../../../../../shared/external-api/dummyjson/dummyjson.product.service";
import { DemoAppCmsProductTableBuilderPaginationService } from "./demo.app.cms.product.table.builder.pagination.service";
import { DemoAppCmsProductFilterSearchService } from "../../list/filter/demo.app.cms.product.list.filter.search.service";
import { TableBuilderRefresher, TABLE_BUILDER_REFRESH_TOKEN } from "../../../../../shared/table-builder/table.builder.token";
import { DemoAppCmsProductListDataFactory, DemoAppCmsProductListDataHandlerVisitor, IProductListResourceParam } from "../../list/demo.app.cms.product.list.adapter";

@Injectable()
export class DemoAppCmsProductTableBuilderService extends TableBuilderService {
    private readonly destroyRef: DestroyRef = inject(DestroyRef);
    private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private readonly refresher: TableBuilderRefresher = inject<TableBuilderRefresher>(TABLE_BUILDER_REFRESH_TOKEN);
    private readonly productService: DummyJsonProductService = inject(DummyJsonProductService);
    private readonly filterService: DemoAppCmsProductFilterService = inject(DemoAppCmsProductFilterService);
    private readonly searchFormService: DemoAppCmsProductFilterSearchService = inject(DemoAppCmsProductFilterSearchService);
    private readonly tableBuilderSortService: DemoAppCmsProductTableBuilderSortService = inject(DemoAppCmsProductTableBuilderSortService);
    private readonly tableBuilderPaginationService: DemoAppCmsProductTableBuilderPaginationService = inject(DemoAppCmsProductTableBuilderPaginationService);

    public override init(): void {
        this.activatedRoute.queryParams
            .pipe(
                skip(1),
                takeUntilDestroyed(this.destroyRef)
            ).subscribe(async () => {
                this.refresher.refresh();
            });
    }


    public override async getData(): Promise<IProductAdapter[]> {
        try {
            this.setLoading(true);
            const params: IProductListResourceParam = {
                limit: this.tableBuilderPaginationService.pageSize,
                skip: this.tableBuilderPaginationService.page,
                sortBy: this.tableBuilderSortService.sort.column!,
                order: this.tableBuilderSortService.sort.direction!,
                q: this.searchFormService.searchText,
                category: this.filterService.filter.category()!
            }

            const factory = DemoAppCmsProductListDataFactory.create(params);
            const visitor = new DemoAppCmsProductListDataHandlerVisitor(this.productService);
            const result = await lastValueFrom(factory.accept(visitor));

            this.tableBuilderPaginationService.setCount(result.total);

            const products: IProductAdapter[] = [];

            for (let product of result.products) {
                products.push(new ProductAdapter(product));
            }

            return products;
        } catch (error) {
            console.warn(error);

            return [];
        } finally {
            this.setLoading(false);
        }
    }

    public override reset(): void {
        // do nothing
    }
}
