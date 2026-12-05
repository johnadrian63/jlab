import { Provider } from "@angular/core";

import { DemoAppCmsProductCategoryTableBuilderService } from "./demo.app.cms.product.category.table.builder.service.";
import { DemoAppCmsProductCategoryTableBuilderSortService } from "./demo.app.cms.product.category.table.builder.sort.service";
import { DemoAppCmsProductCategoryTableBuilderColumnService } from "./demo.app.cms.product.category.table.builder.column.service";
import { DemoAppCmsProductCategoryTableBuilderSelectionService } from "./demo.app.cms.product.category.table.builder.selection.service";
import { DemoAppCmsProductCategoryTableBuilderPaginationService } from "./demo.app.cms.product.category.table.builder.pagination.service";
import { DemoAppCmsProductCategoryTableBuilderColumnHeaderService } from "./demo.app.cms.product.category.table.builder.column.header.service";
import { TableBuilderPaginationBaseService } from "../../../../../shared/table-builder/service/table.builder.pagination.base.service";
import { TableBuilderService, TableBuilderColumnHeaderService, TableBuilderColumnService, TableBuilderSelectionService, TableBuilderSortBaseService } from "../../../../../shared/table-builder";

export function getDemoAppCmsProductCategoryTableBuilderProviders(): Provider[] {
    return [
        DemoAppCmsProductCategoryTableBuilderService,
        {
            provide: TableBuilderService,
            useExisting: DemoAppCmsProductCategoryTableBuilderService,
        },
        DemoAppCmsProductCategoryTableBuilderColumnHeaderService,
        {
            provide: TableBuilderColumnHeaderService,
            useExisting: DemoAppCmsProductCategoryTableBuilderColumnHeaderService
        },
        DemoAppCmsProductCategoryTableBuilderColumnService,
        {
            provide: TableBuilderColumnService,
            useExisting: DemoAppCmsProductCategoryTableBuilderColumnService
        },
        DemoAppCmsProductCategoryTableBuilderPaginationService,
        {
            provide: TableBuilderPaginationBaseService,
            useExisting: DemoAppCmsProductCategoryTableBuilderPaginationService
        },
        DemoAppCmsProductCategoryTableBuilderSelectionService,
        {
            provide: TableBuilderSelectionService,
            useExisting: DemoAppCmsProductCategoryTableBuilderSelectionService
        },
        DemoAppCmsProductCategoryTableBuilderSortService,
        {
            provide: TableBuilderSortBaseService,
            useExisting: DemoAppCmsProductCategoryTableBuilderSortService
        }
    ];
}
