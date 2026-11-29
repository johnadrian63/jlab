import { Component, inject } from "@angular/core";
import { FieldTree, FormField, FormRoot } from "@angular/forms/signals";

import { ISearchForm } from "../../../../shared/search-form/search.form.model";
import { DemoAppCmsRecipeListService } from "../list/demo.app.cms.recipe.list.service";
import { DemoAppCmsRecipeFilterSearchService } from "./demo.app.cms.recipe.filter.search.service";

@Component({
    selector: "app-demo-app-cms-recipe-filter",
    templateUrl: "./demo.app.cms.recipe.filter.html",
    host: {
        class: "block"
    },
    imports: [FormRoot, FormField]
})
export class DemoAppCmsRecipeFilter {

    public get totalRecipes(): number {
        return this.recipeListService.dataSource?.length ?? 0;
    }

    public get searchForm(): FieldTree<ISearchForm> {
        return this.searchService.searchForm;
    }

    private readonly recipeListService: DemoAppCmsRecipeListService = inject<DemoAppCmsRecipeListService>(DemoAppCmsRecipeListService);
    private readonly searchService: DemoAppCmsRecipeFilterSearchService = inject<DemoAppCmsRecipeFilterSearchService>(DemoAppCmsRecipeFilterSearchService);
}
