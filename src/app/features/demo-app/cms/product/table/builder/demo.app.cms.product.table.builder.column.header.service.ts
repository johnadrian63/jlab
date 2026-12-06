import { Injectable } from "@angular/core";

import { ProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { demoAppCmsProductTableBuilderHeaderMapper } from "./demo.app.cms.product.table.builder.config";
import { TableBuilderColumnHeaderService, TableBuilderHeaderCellData } from "../../../../../shared/table-builder";

@Injectable()
export class DemoAppCmsProductTableBuilderColumnHeaderService extends TableBuilderColumnHeaderService<ProductAdapter> {
    public override headers: Map<keyof ProductAdapter, TableBuilderHeaderCellData> = new Map<keyof ProductAdapter, TableBuilderHeaderCellData>();

    private readonly userListColumnKeys = "productTableColumnKey";

    public override register(): void {
        for (const header of demoAppCmsProductTableBuilderHeaderMapper.entries()) {
            const key = header[0];
            const label = header[1].label;

            let sortable = false;
            let movable = false;
            let freezed = false;
            let width = "";

            if (["firstName", "email", "university", "companyName"].includes(key)) {
                width = "250px";
            } else {
                width = "170px";
            }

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

    protected override resolveColumnKeys(columnKeys: (keyof ProductAdapter)[]): void {
        const cachedColumns = localStorage.getItem(this.userListColumnKeys);

        if (cachedColumns) {
            this.columnsToDisplay = JSON.parse(cachedColumns);
        } else {
            this.columnsToDisplay = columnKeys;
        }
    }

    public override handleColumnOrder(columns: (keyof ProductAdapter)[]): void {
        localStorage.setItem(this.userListColumnKeys, JSON.stringify(columns));
    }

    public override reset(): void {
        // cleanup logic here
    }
}
