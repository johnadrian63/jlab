import { Component, inject } from "@angular/core";
import { PageEvent } from "@angular/material/paginator";
import { faKitchenSet } from "@fortawesome/free-solid-svg-icons";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";

import { IRecipeAdapter } from "../demo.app.cms.model.adapter";
import { DemoAppCmsRecipeListCard } from "./card/demo.app.cms.recipe.list.card";
import { DemoAppCmsRecipeListService } from "./demo.app.cms.recipe.list.service";
import { DemoAppCmsRecipeListFilter } from "./filter/demo.app.cms.recipe.list.filter";
import { DemoAppCmsRecipeListSortService } from "./demo.app.cms.recipe.list.sort.service";
import { DemoAppCmsRecipeListSkeleton } from "./skeleton/demo.app.cms.recipe.list.skeleton";
import { DemoAppCmsRecipeFilterService } from "./filter/demo.app.cms.recipe.list.filter.service";
import { DemoAppCmsRecipeListPaginationService } from "./demo.app.cms.recipe.list.pagination.service";
import { DemoAppCmsRecipeFilterSearchService } from "./filter/demo.app.cms.recipe.list.filter.search.service";
import { PageSizeOptions, UiPaginatorComponent } from "../../../../shared/ui/paginator/ui.paginator.component";

@Component({
    selector: "app-demo-app-cms-recipe-list",
    templateUrl: "./demo.app.cms.recipe.list.html",
    providers: [
        DemoAppCmsRecipeListService,
        DemoAppCmsRecipeListSortService,
        DemoAppCmsRecipeFilterService,
        DemoAppCmsRecipeListPaginationService,
        DemoAppCmsRecipeFilterSearchService,
    ],
    imports: [
        FaIconComponent,
        DemoAppCmsRecipeListCard,
        DemoAppCmsRecipeListSkeleton,
        DemoAppCmsRecipeListFilter,
        UiPaginatorComponent
    ]
})
export class DemoAppCmsRecipeList {

    public get recipes(): IRecipeAdapter[] | undefined {
        return this.recipeListService.items;
    }

    public get isLoading(): boolean {
        return this.recipeListService.isLoading();
    }

    public get error(): Error | undefined {
        return this.recipeListService.error();
    }

    public get page(): number {
        return this.paginationService.page;
    }

    public get pageSize(): number {
        return this.paginationService.pageSize;
    }

    public get pageSizeOptions(): Array<PageSizeOptions> {
        return this.paginationService.pageSizeOptions;
    }

    public get count(): number {
        return this.paginationService.count;
    }

    public readonly emptyRecipeIcon = faKitchenSet;

    private readonly recipeListService: DemoAppCmsRecipeListService = inject<DemoAppCmsRecipeListService>(DemoAppCmsRecipeListService);
    private readonly paginationService: DemoAppCmsRecipeListPaginationService = inject<DemoAppCmsRecipeListPaginationService>(DemoAppCmsRecipeListPaginationService);

    public handlePageChanged(pageEvent: PageEvent): void {
        this.paginationService.setPaging(pageEvent.pageIndex, pageEvent.pageSize);
    }
}
