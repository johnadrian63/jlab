import { Component } from "@angular/core";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

import { SearchForm } from "../../../../shared/search-form/search.form";
import { DemoAppCmsPostListView } from "./view/demo.app.cms.post.list.view";
import { SearchFormService } from "../../../../shared/search-form/search.form.service";
import { TABLE_BUILDER_REFRESHER_PROVIDER } from "../../../../shared/table-builder/table.builder.token";
import { DemoAppCmsPostListFilterSearchService } from "./filter/demo.app.cms.post.list.filter.search.service";
import { DemoAppCmsPostListTableBuilderService } from "./table-builder/demo.app.cms.post.list.table.builder.service";
import { TableBuilderColumnService, TableBuilderService, TableBuilderSortBaseService } from "../../../../shared/table-builder";
import { DemoAppCmsPostListTableBuilderSortService } from "./table-builder/demo.app.cms.post.list.table.builder.sort.service";
import { DemoAppCmsPostListTableBuilderColumnService } from "./table-builder/demo.app.cms.post.list.table.builder.column.service";
import { TableBuilderPaginationBaseService } from "../../../../shared/table-builder/service/table.builder.pagination.base.service";
import { DemoAppCmsPostListTableBuilderPaginationService } from "./table-builder/demo.app.cms.post.list.table.builder.pagination.service";

@Component({
    selector: "app-demo-app-cms-post-list",
    templateUrl: "./demo.app.cms.post.list.html",
    imports: [
        DemoAppCmsPostListView,
        SearchForm
    ],
    providers: [
        DemoAppCmsPostListFilterSearchService,
        {
            provide: SearchFormService,
            useExisting: DemoAppCmsPostListFilterSearchService
        },
        DemoAppCmsPostListTableBuilderService,
        {
            provide: TableBuilderService,
            useExisting: DemoAppCmsPostListTableBuilderService
        },
        DemoAppCmsPostListTableBuilderPaginationService,
        {
            provide: TableBuilderPaginationBaseService,
            useExisting: DemoAppCmsPostListTableBuilderPaginationService
        },
        DemoAppCmsPostListTableBuilderSortService,
        {
            provide: TableBuilderSortBaseService,
            useExisting: DemoAppCmsPostListTableBuilderSortService
        },
        DemoAppCmsPostListTableBuilderColumnService,
        {
            provide: TableBuilderColumnService,
            useExisting: DemoAppCmsPostListTableBuilderColumnService,
        },
        TABLE_BUILDER_REFRESHER_PROVIDER
    ]
})
export class DemoAppCmsPostList {
    public readonly faPlus = faPlus;
}
