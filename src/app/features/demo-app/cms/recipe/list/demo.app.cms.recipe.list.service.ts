import { inject, Injectable, ResourceRef, resource } from "@angular/core";
import { lastValueFrom } from "rxjs";

import { IRecipeAdapter, RecipeAdapter } from "../demo.app.cms.model.adapter";
import { DemoAppCmsRecipeListSortService } from "./demo.app.cms.recipe.list.sort.service";
import { DataCollatorService } from "../../../../shared/data-collator/data.collator.service";
import { DemoAppCmsRecipeListPaginationService } from "./demo.app.cms.recipe.list.pagination.service";
import { DemoAppCmsRecipeFilterSearchService } from "../filter/demo.app.cms.recipe.filter.search.service";
import { DummyJsonRecipeService } from "../../../../shared/external-api/dummyjson/dummyjson.recipe.service";
import { DemoAppCmsRecipeListDataFactory, DemoAppCmsRecipeListDataHandlerVisitor, IRecipeListResourceParam } from "./demo.app.cms.recipe.list.adapter";


@Injectable()
export class DemoAppCmsRecipeListService extends DataCollatorService<IRecipeAdapter[]> {
    protected override resource: ResourceRef<IRecipeAdapter[] | undefined> = resource({
        params: () => {
            return {
                skip: this.paginationService.page,
                limit: this.paginationService.pageSize,
                sortBy: this.sortService.sortBy!,
                order: this.sortService.order!,
                q: this.searchService.searchText,
                tag: "",
                mealType: "",

            };
        },
        loader: ({ params }) => this.fetchData(params)
    })
    private readonly recipeService: DummyJsonRecipeService = inject<DummyJsonRecipeService>(DummyJsonRecipeService);
    private readonly paginationService: DemoAppCmsRecipeListPaginationService = inject<DemoAppCmsRecipeListPaginationService>(DemoAppCmsRecipeListPaginationService);
    private readonly sortService: DemoAppCmsRecipeListSortService = inject<DemoAppCmsRecipeListSortService>(DemoAppCmsRecipeListSortService);
    private readonly searchService: DemoAppCmsRecipeFilterSearchService = inject<DemoAppCmsRecipeFilterSearchService>(DemoAppCmsRecipeFilterSearchService);

    protected async fetchData(params: IRecipeListResourceParam): Promise<IRecipeAdapter[]> {
        const visitor = DemoAppCmsRecipeListDataFactory.create(params);
        const request = visitor.accept(new DemoAppCmsRecipeListDataHandlerVisitor(this.recipeService));
        const result = await lastValueFrom(request);

        this.paginationService.setCount(result.total);

        const recipes: IRecipeAdapter[] = [];

        for (let recipe of result.recipes) {
            recipes.push(new RecipeAdapter(recipe));
        }

        return recipes;
    }

    public override reset(): void {
        // do nothing
    }
}
