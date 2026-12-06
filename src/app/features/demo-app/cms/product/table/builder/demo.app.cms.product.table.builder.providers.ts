import { Provider } from "@angular/core";

import { DemoAppCmsProductTableBuilderService } from "./demo.app.cms.product.table.builder.service";
import { TABLE_BUILDER_REFRESHER_PROVIDER } from "../../../../../shared/table-builder/table.builder.token";
import { DemoAppCmsProductFilterService } from "../../list/filter/demo.app.cms.product.list.filter.service";
import { DemoAppCmsProductTableBuilderSortService } from "./demo.app.cms.product.table.builder.sort.service";
import { DemoAppCmsProductTableBuilderColumnService } from "./demo.app.cms.product.table.builder.column.service";
import { DemoAppCmsProductTableBuilderSelectionService } from "./demo.app.cms.product.table.builder.selection.service";
import { DemoAppCmsProductFilterSearchService } from "../../list/filter/demo.app.cms.product.list.filter.search.service";
import { DemoAppCmsProductTableBuilderPaginationService } from "./demo.app.cms.product.table.builder.pagination.service";
import { DemoAppCmsProductTableBuilderColumnHeaderService } from "./demo.app.cms.product.table.builder.column.header.service";
import { TableBuilderPaginationBaseService } from "../../../../../shared/table-builder/service/table.builder.pagination.base.service";
import { TableBuilderService, TableBuilderColumnHeaderService, TableBuilderSortBaseService, TableBuilderSelectionService, TableBuilderColumnService } from "../../../../../shared/table-builder";

export function getDemoAppCmsProductTableBuilderProviders(): Provider[] {
    return [
        DemoAppCmsProductFilterSearchService,
        DemoAppCmsProductFilterService,
        DemoAppCmsProductTableBuilderService,
        {
            provide: TableBuilderService,
            useExisting: DemoAppCmsProductTableBuilderService
        },
        DemoAppCmsProductTableBuilderPaginationService,
        {
            provide: TableBuilderPaginationBaseService,
            useExisting: DemoAppCmsProductTableBuilderPaginationService
        },
        DemoAppCmsProductTableBuilderColumnHeaderService,
        {
            provide: TableBuilderColumnHeaderService,
            useExisting: DemoAppCmsProductTableBuilderColumnHeaderService
        },
        DemoAppCmsProductTableBuilderSortService,
        {
            provide: TableBuilderSortBaseService,
            useExisting: DemoAppCmsProductTableBuilderSortService
        },
        DemoAppCmsProductTableBuilderSelectionService,
        {
            provide: TableBuilderSelectionService,
            useExisting: DemoAppCmsProductTableBuilderSelectionService,
        },
        DemoAppCmsProductTableBuilderColumnService,
        {
            provide: TableBuilderColumnService,
            useExisting: DemoAppCmsProductTableBuilderColumnService,
        },
        TABLE_BUILDER_REFRESHER_PROVIDER
    ];
}