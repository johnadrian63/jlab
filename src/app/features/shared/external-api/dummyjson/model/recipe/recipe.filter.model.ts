import { IPageOptions, ISort } from "../filter.model";

export interface IRecipeDefaultFilter extends ISort, IPageOptions { }

export interface IRecipeSearchFilter extends ISort, IPageOptions {
    q: string;
}