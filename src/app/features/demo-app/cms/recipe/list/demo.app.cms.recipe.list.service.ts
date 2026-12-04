import { inject, Injectable, ResourceRef, resource, computed, Signal } from "@angular/core";
import { lastValueFrom } from "rxjs";

import { IRecipeAdapter, RecipeAdapter } from "../demo.app.cms.model.adapter";
import { DemoAppCmsRecipeListSortService } from "./demo.app.cms.recipe.list.sort.service";
import { DemoAppCmsRecipeFilterService } from "./filter/demo.app.cms.recipe.list.filter.service";
import { DemoAppCmsRecipeListPaginationService } from "./demo.app.cms.recipe.list.pagination.service";
import { DemoAppCmsRecipeFilterSearchService } from "./filter/demo.app.cms.recipe.list.filter.search.service";
import { DummyJsonRecipeService } from "../../../../shared/external-api/dummyjson/dummyjson.recipe.service";
import { DataCollatorPagedService, IDataCollatorPaged, toPaged } from "../../../../shared/data-collator/data.collator.paged.service";
import { DemoAppCmsRecipeListDataFactory, DemoAppCmsRecipeListDataHandlerVisitor, IRecipeListResourceParam } from "./demo.app.cms.recipe.list.adapter";

@Injectable()
export class DemoAppCmsRecipeListService extends DataCollatorPagedService<IRecipeAdapter> {
    public override count: Signal<number> = computed(() => {
        return this.value?.count ?? 0;
    });

    protected override resource: ResourceRef<IDataCollatorPaged<IRecipeAdapter> | undefined> = resource({
        params: () => {
            return {
                skip: this.paginationService.page,
                limit: this.paginationService.pageSize,
                sortBy: this.sortService.sortBy,
                order: this.sortService.order,
                q: this.searchService.searchText,
                tag: this.filterService.filter.cuisine() ?? ""

            };
        },
        loader: ({ params }) => this.fetchData(params)
    });

    private readonly recipeService: DummyJsonRecipeService = inject(DummyJsonRecipeService);
    private readonly paginationService: DemoAppCmsRecipeListPaginationService = inject(DemoAppCmsRecipeListPaginationService);
    private readonly sortService: DemoAppCmsRecipeListSortService = inject(DemoAppCmsRecipeListSortService);
    private readonly searchService: DemoAppCmsRecipeFilterSearchService = inject(DemoAppCmsRecipeFilterSearchService);
    private readonly filterService: DemoAppCmsRecipeFilterService = inject(DemoAppCmsRecipeFilterService);

    constructor() {
        super();

        this.paginationService.bindCount(this.count);
    }

    protected async fetchData(params: IRecipeListResourceParam): Promise<IDataCollatorPaged<IRecipeAdapter> | undefined> {
        const visitor = DemoAppCmsRecipeListDataFactory.create(params);
        const request = visitor.accept(new DemoAppCmsRecipeListDataHandlerVisitor(this.recipeService));
        const result = await lastValueFrom(request);

        const recipes: IRecipeAdapter[] = [];

        for (let recipe of result.recipes) {
            recipes.push(new RecipeAdapter(recipe));
        }

        return toPaged(recipes, result.total);
    }

    public override reset(): void {
        // do nothing
    }
}
