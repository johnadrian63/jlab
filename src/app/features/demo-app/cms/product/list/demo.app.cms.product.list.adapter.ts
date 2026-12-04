import { IProductDefaultFilter, IProductSearchFilter } from "../../../../shared/external-api/dummyjson/model/product/product.filter.model";

export type IProductListResourceParam = IProductDefaultFilter & IProductSearchFilter;
