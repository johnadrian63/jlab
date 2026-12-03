import { inject, Service } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

import { IRecipe, IRecipeCollection } from "./model/recipe/recipe.model";
import { IRecipeDefaultFilter, IRecipeSearchFilter } from "./model/recipe/recipe.filter.model";

@Service()
export class DummyJsonRecipeService {
    private readonly apiUrl = "https://dummyjson.com/recipes";
    private readonly httpClient: HttpClient = inject<HttpClient>(HttpClient);

    public getRecipes(filter: IRecipeDefaultFilter): Observable<IRecipeCollection> {
        return this.httpClient.get<IRecipeCollection>(this.apiUrl, {
            params: {
                ...filter
            }
        });
    }

    public getRecipe(recipeId: number): Observable<IRecipe> {
        return this.httpClient.get<IRecipe>(`${this.apiUrl}/${recipeId}`);
    }

    public searchRecipes(filter: IRecipeSearchFilter): Observable<IRecipeCollection> {
        return this.httpClient.get<IRecipeCollection>(`${this.apiUrl}/search`, {
            params: {
                ...filter
            }
        });
    }

    public getRecipesByTag(tag: string, filter: IRecipeDefaultFilter): Observable<IRecipeCollection> {
        return this.httpClient.get<IRecipeCollection>(`${this.apiUrl}/tag/${tag}`, {
            params: {
                ...filter
            }
        });
    }

    public getRecipesByMealType(mealType: string, filter: IRecipeDefaultFilter): Observable<IRecipeCollection> {
        return this.httpClient.get<IRecipeCollection>(`${this.apiUrl}/meal-type/${mealType}`, {
            params: {
                ...filter
            }
        });
    }

    public getTags(): Observable<string[]> {
        return this.httpClient.get<string[]>(`${this.apiUrl}/tags`);
    }
}
