import { ISort, IPageOptions } from "../filter.model";

export interface IProductDefaultFilter extends ISort, IPageOptions { }

export interface IProductSearchFilter extends ISort, IPageOptions {
    q: string;
}
