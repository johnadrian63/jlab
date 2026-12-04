import { Router } from "@angular/router";
import { Component, inject, linkedSignal, ResourceRef } from "@angular/core";
import { FieldTree, form, FormField, FormRoot } from "@angular/forms/signals";
import { rxResource } from "@angular/core/rxjs-interop";
import { FormsModule } from "@angular/forms";
import { Observable } from "rxjs";

import { ISearchForm } from "../../../../../shared/search-form/search.form.model";
import { DemoAppCmsRecipeListService } from "../demo.app.cms.recipe.list.service";
import { DemoAppCmsRecipeFilterService } from "./demo.app.cms.recipe.list.filter.service";
import { DemoAppCmsRecipeListSortService } from "../demo.app.cms.recipe.list.sort.service";
import { DemoAppCmsRecipeFilterSearchService } from "./demo.app.cms.recipe.list.filter.search.service";
import { DummyJsonRecipeService } from "../../../../../shared/external-api/dummyjson/dummyjson.recipe.service";

interface IRecipeFilterForm {
    cuisine: string;
    rating: string;
}

@Component({
    selector: "app-demo-app-cms-recipe-list-filter",
    templateUrl: "./demo.app.cms.recipe.list.filter.html",
    host: {
        class: "block"
    },
    imports: [FormRoot, FormField, FormsModule]
})
export class DemoAppCmsRecipeListFilter {

    public get totalRecipes(): number {
        return this.recipeListService.count();
    }

    public get searchForm(): FieldTree<ISearchForm> {
        return this.searchService.searchForm;
    }

    private readonly router: Router = inject(Router);
    private readonly recipeService: DummyJsonRecipeService = inject(DummyJsonRecipeService);
    private readonly recipeListService: DemoAppCmsRecipeListService = inject(DemoAppCmsRecipeListService);
    private readonly filterService: DemoAppCmsRecipeFilterService = inject(DemoAppCmsRecipeFilterService);
    private readonly sortService: DemoAppCmsRecipeListSortService = inject(DemoAppCmsRecipeListSortService);
    private readonly searchService: DemoAppCmsRecipeFilterSearchService = inject(DemoAppCmsRecipeFilterSearchService);

    public readonly tagResource: ResourceRef<string[] | undefined> = rxResource({
        stream: () => this.fetchTags()
    });
    public readonly filterModel = linkedSignal<IRecipeFilterForm>(() => ({
        cuisine: this.filterService.filter.cuisine() ?? "",
        rating: this.sortService.rating() ?? "",
    }));
    public readonly filterForm = form(this.filterModel);

    public selectCuisineFilter(cuisine: string): void {
        this.router.navigate([], {
            queryParams: {
                searchText: undefined,
                cuisine: cuisine || undefined
            },
            queryParamsHandling: "merge"
        });
    }

    public selectRatingFilter(rating: string): void {
        const ratingMap = this.sortService.ratingToSortMap.get(rating);

        this.router.navigate([], {
            queryParams: {
                sortBy: ratingMap?.[0],
                order: ratingMap?.[1],
            },
            queryParamsHandling: "merge"
        });
    }

    private fetchTags(): Observable<string[]> {
        return this.recipeService.getTags();
    }
}
