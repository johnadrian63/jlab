import { Injectable } from "@angular/core";

import { IProductCategoryAdapter } from "../demo.app.cms.post.category.adapter";
import { demoAppCmsProductCategoryTableBuilderHeaderMapper } from "./demo.app.cms.product.category.table.builder.config";
import { TableBuilderColumnHeaderService, TableBuilderHeaderCellData } from "../../../../../shared/table-builder";

@Injectable()
export class DemoAppCmsProductCategoryTableBuilderColumnHeaderService extends TableBuilderColumnHeaderService<IProductCategoryAdapter> {
    public override headers: Map<keyof IProductCategoryAdapter, TableBuilderHeaderCellData> = new Map<keyof IProductCategoryAdapter, TableBuilderHeaderCellData>([]);

    public override register(): void {
        for (const header of demoAppCmsProductCategoryTableBuilderHeaderMapper.entries()) {
            const key = header[0];
            const label = header[1].label;

            let sortable = false;
            let movable = false;
            let freezed = false;
            let width = "";

            this.headers.set(key, new TableBuilderHeaderCellData(
                key,
                label,
                sortable,
                movable,
                freezed,
                width
            ));
        }
    }

    public override reset(): void {
        // do nothing
    }

    public override handleColumnOrder(columns: (keyof IProductCategoryAdapter)[]): void {
        // not supported
    }
}
