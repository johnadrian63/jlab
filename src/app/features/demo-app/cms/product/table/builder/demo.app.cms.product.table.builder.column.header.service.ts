import { Injectable } from "@angular/core";

import { IProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { demoAppCmsProductTableBuilderHeaderMapper } from "./demo.app.cms.product.table.builder.config";
import { TableBuilderColumnHeaderService, TableBuilderHeaderCellData } from "../../../../../shared/table-builder";

@Injectable()
export class DemoAppCmsProductTableBuilderColumnHeaderService extends TableBuilderColumnHeaderService<IProductAdapter> {
    public override headers: Map<keyof IProductAdapter, TableBuilderHeaderCellData> = new Map<keyof IProductAdapter, TableBuilderHeaderCellData>();

    private readonly userListColumnKeys = "productTableColumnKey";

    public override register(): void {
        for (const header of demoAppCmsProductTableBuilderHeaderMapper.entries()) {
            const key = header[0];
            const label = header[1].label;

            let sortable = false;
            let movable = false;
            let freezed = false;
            let width = "170px";

            if (key === "id") {
                width = "130px";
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

    protected override resolveColumnKeys(columnKeys: (keyof IProductAdapter)[]): void {
        const cachedColumns = localStorage.getItem(this.userListColumnKeys);

        if (cachedColumns) {
            this.columnsToDisplay = JSON.parse(cachedColumns);
        } else {
            this.columnsToDisplay = columnKeys;
        }
    }

    public override handleColumnOrder(columns: (keyof IProductAdapter)[]): void {
        localStorage.setItem(this.userListColumnKeys, JSON.stringify(columns));
    }

    public override reset(): void {
        // cleanup logic here
    }
}
