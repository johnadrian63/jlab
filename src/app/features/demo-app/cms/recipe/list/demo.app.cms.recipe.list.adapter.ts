import { Observable } from "rxjs";

import { IRecipeCollection } from "../../../../shared/external-api/dummyjson/model/recipe/recipe.model";
import { DummyJsonRecipeService } from "../../../../shared/external-api/dummyjson/dummyjson.recipe.service";
import { IRecipeDefaultFilter, IRecipeSearchFilter } from "../../../../shared/external-api/dummyjson/model/recipe/recipe.filter.model";

export type IRecipeListResourceParam = IRecipeDefaultFilter & IRecipeSearchFilter & { tag: string };

export interface IDemoAppCmsRecipeListAdapter<T> {
    visitGetRecipes(handler: DemoAppCmsRecipeListDataHandler): T;
    visitSearchRecipes(handler: DemoAppCmsRecipeListSearchDataHandler): T;
    visitGetRecipesByTag(handler: DemoAppCmsRecipeListByTagDataHandler): T;
    visitGetRecipesByMealType(handler: DemoAppCmsRecipeListByMealTypeDataHandler): T;
}

export interface IDemoAppCmsRecipeListDataHandler {
    accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T;
}

export class DemoAppCmsRecipeListDataHandler implements IDemoAppCmsRecipeListDataHandler {
    constructor(public readonly filter: IRecipeDefaultFilter) { }

    public accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T {
        return visitor.visitGetRecipes(this);
    }
}

export class DemoAppCmsRecipeListSearchDataHandler implements IDemoAppCmsRecipeListDataHandler {
    constructor(public readonly filter: IRecipeSearchFilter) { }

    public accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T {
        return visitor.visitSearchRecipes(this);
    }
}
export class DemoAppCmsRecipeListByTagDataHandler implements IDemoAppCmsRecipeListDataHandler {
    constructor(
        public readonly tag: string,
        public readonly filter: IRecipeDefaultFilter,
    ) { }

    public accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T {
        return visitor.visitGetRecipesByTag(this);
    }
}

export class DemoAppCmsRecipeListByMealTypeDataHandler implements IDemoAppCmsRecipeListDataHandler {
    constructor(
        public readonly mealType: string,
        public readonly filter: IRecipeDefaultFilter
    ) { }

    public accept<T>(visitor: IDemoAppCmsRecipeListAdapter<T>): T {
        return visitor.visitGetRecipesByMealType(this);
    }
}

export class DemoAppCmsRecipeListDataFactory {
    public static create(filter: IRecipeListResourceParam): IDemoAppCmsRecipeListDataHandler {
        const { limit, skip, sortBy, order, tag, q } = filter;

        const defaultFilter: IRecipeDefaultFilter = { limit, skip };

        if (sortBy && order) {
            defaultFilter.sortBy = sortBy;
            defaultFilter.order = order;
        }

        if (q) {
            const searchFilter: IRecipeSearchFilter = { ...defaultFilter, q };

            return new DemoAppCmsRecipeListSearchDataHandler(searchFilter);
        }

        if (tag) {
            const { tag } = filter;

            return new DemoAppCmsRecipeListByTagDataHandler(tag, defaultFilter);
        }

        return new DemoAppCmsRecipeListDataHandler(defaultFilter);
    }
}

export class DemoAppCmsRecipeListDataHandlerVisitor implements IDemoAppCmsRecipeListAdapter<Observable<IRecipeCollection>> {
    constructor(public readonly recipeService: DummyJsonRecipeService) { }

    public visitGetRecipes(handler: DemoAppCmsRecipeListDataHandler): Observable<IRecipeCollection> {
        return this.recipeService.getRecipes(handler.filter);
    }

    public visitSearchRecipes(handler: DemoAppCmsRecipeListSearchDataHandler): Observable<IRecipeCollection> {
        return this.recipeService.searchRecipes(handler.filter);
    }

    public visitGetRecipesByTag(handler: DemoAppCmsRecipeListByTagDataHandler): Observable<IRecipeCollection> {
        return this.recipeService.getRecipesByTag(handler.tag, handler.filter);
    }

    public visitGetRecipesByMealType(handler: DemoAppCmsRecipeListByMealTypeDataHandler): Observable<IRecipeCollection> {
        return this.recipeService.getRecipesByMealType(handler.mealType, handler.filter);
    }
}
