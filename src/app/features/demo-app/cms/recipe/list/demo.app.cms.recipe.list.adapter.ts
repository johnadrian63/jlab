import { Observable } from "rxjs";

import { IRecipeCollection } from "../../../../shared/external-api/dummyjson/model/recipe/recipe.model";
import { DummyJsonRecipeService } from "../../../../shared/external-api/dummyjson/dummyjson.recipe.service";
import { IRecipeDefaultFilter, IRecipeSearchFilter } from "../../../../shared/external-api/dummyjson/model/recipe/recipe.filter.model";

export interface IDemoAppCmsRecipeListAdapter<T> {
    visitGetRecipes(handler: DemoAppCmsRecipeListGetRecipesDataHandler): T;
    visitSearchRecipes(handler: DemoAppCmsRecipeListSearchRecipesDataHandler): T;
    visitGetRecipesByTag(handler: DemoAppCmsRecipeListGetRecipesByTagDataHandler): T;
    visitGetRecipesByMealType(handler: DemoAppCmsRecipeListGetRecipesByMealTypeDataHandler): T;
}

export interface IDemoAppCmsRecipeListDataHandler {
    accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T;
}

export class DemoAppCmsRecipeListGetRecipesDataHandler implements IDemoAppCmsRecipeListDataHandler {
    constructor(public readonly filter: IRecipeDefaultFilter) { }

    public accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T {
        return visitor.visitGetRecipes(this);
    }
}

export class DemoAppCmsRecipeListSearchRecipesDataHandler implements IDemoAppCmsRecipeListDataHandler {
    constructor(public readonly filter: IRecipeSearchFilter) { }

    public accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T {
        return visitor.visitSearchRecipes(this);
    }
}
export class DemoAppCmsRecipeListGetRecipesByTagDataHandler implements IDemoAppCmsRecipeListDataHandler {
    constructor(
        public readonly tag: string,
        public readonly filter: IRecipeDefaultFilter,
    ) { }

    public accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T {
        return visitor.visitGetRecipesByTag(this);
    }
}

export class DemoAppCmsRecipeListGetRecipesByMealTypeDataHandler implements IDemoAppCmsRecipeListDataHandler {
    constructor(
        public readonly mealType: string,
        public readonly filter: IRecipeDefaultFilter
    ) { }

    public accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T {
        return visitor.visitGetRecipesByMealType(this);
    }
}

export type IRecipeListResourceParam = IRecipeDefaultFilter & IRecipeSearchFilter & { tag: string } & { mealType: string };

export class DemoAppCmsRecipeListDataFactory {
    public static create(filter: IRecipeListResourceParam): IDemoAppCmsRecipeListDataHandler {
        const { limit, skip, sortBy, order, tag, mealType, q } = filter;

        const defaultFilter: IRecipeDefaultFilter = { limit, skip };

        if (sortBy && order) {
            defaultFilter.sortBy = sortBy;
            defaultFilter.order = order;
        }

        if (q) {
            const { q, ...defaultFilter } = filter

            const searchFilter: IRecipeSearchFilter = { ...defaultFilter, q };

            return new DemoAppCmsRecipeListSearchRecipesDataHandler(searchFilter);
        }

        if (tag) {
            const { tag } = filter;

            return new DemoAppCmsRecipeListGetRecipesByTagDataHandler(tag, defaultFilter);
        }

        if (mealType) {
            const { mealType } = filter;

            return new DemoAppCmsRecipeListGetRecipesByTagDataHandler(mealType, defaultFilter);
        }

        return new DemoAppCmsRecipeListGetRecipesDataHandler(defaultFilter);
    }
}

export class DemoAppCmsRecipeListDataHandlerVisitor implements IDemoAppCmsRecipeListAdapter<Observable<IRecipeCollection>> {
    constructor(public readonly recipeService: DummyJsonRecipeService) { }

    public visitGetRecipes(handler: DemoAppCmsRecipeListGetRecipesDataHandler): Observable<IRecipeCollection> {
        return this.recipeService.getRecipes(handler.filter);
    }

    public visitSearchRecipes(handler: DemoAppCmsRecipeListSearchRecipesDataHandler): Observable<IRecipeCollection> {
        return this.recipeService.searchRecipes(handler.filter);
    }

    public visitGetRecipesByTag(handler: DemoAppCmsRecipeListGetRecipesByTagDataHandler): Observable<IRecipeCollection> {
        return this.recipeService.getRecipesByTag(handler.tag, handler.filter);
    }

    public visitGetRecipesByMealType(handler: DemoAppCmsRecipeListGetRecipesByMealTypeDataHandler): Observable<IRecipeCollection> {
        return this.recipeService.getRecipesByMealType(handler.mealType, handler.filter);
    }
}