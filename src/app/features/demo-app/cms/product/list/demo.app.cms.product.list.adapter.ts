import { Observable } from "rxjs";

import { IProductCollection } from "../../../../shared/external-api/dummyjson/model/product/product.model";
import { DummyJsonProductService } from "../../../../shared/external-api/dummyjson/dummyjson.product.service";
import { IProductDefaultFilter, IProductSearchFilter } from "../../../../shared/external-api/dummyjson/model/product/product.filter.model";

export type IProductListResourceParam = IProductDefaultFilter & IProductSearchFilter & { category: string };

export interface IDemoAppCmsProductListAdapter<T> {
    visitGetProducts(handler: DemoAppCmsProductListDataHandler): T;
    visitSearchProducts(handler: DemoAppCmsProductListSearchDataHandler): T;
    visitGetProductsByCategory(handler: DemoAppCmsProductListByCategoryDataHandler): T;
}

export interface IDemoAppCmsProductListDataHandler {
    accept<T>(visitor: IDemoAppCmsProductListAdapter<T>): T;
}

export class DemoAppCmsProductListDataHandler implements IDemoAppCmsProductListDataHandler {
    constructor(public readonly filter: IProductDefaultFilter) { }

    public accept<T>(visitor: IDemoAppCmsProductListAdapter<T>): T {
        return visitor.visitGetProducts(this);
    }
}

export class DemoAppCmsProductListSearchDataHandler implements IDemoAppCmsProductListDataHandler {
    constructor(public readonly filter: IProductSearchFilter) { }

    public accept<T>(visitor: IDemoAppCmsProductListAdapter<T>): T {
        return visitor.visitSearchProducts(this);
    }
}
export class DemoAppCmsProductListByCategoryDataHandler implements IDemoAppCmsProductListDataHandler {
    constructor(
        public readonly category: string,
        public readonly filter: IProductDefaultFilter,
    ) { }

    public accept<T>(visitor: IDemoAppCmsProductListAdapter<T>): T {
        return visitor.visitGetProductsByCategory(this);
    }
}

export class DemoAppCmsProductListDataFactory {
    public static create(filter: IProductListResourceParam): IDemoAppCmsProductListDataHandler {
        const { limit, skip, sortBy, order, category, q } = filter;

        const defaultFilter: IProductDefaultFilter = { limit, skip };
        
        if (limit !== undefined && skip !== undefined) {
            defaultFilter.limit = limit;
            defaultFilter.skip = limit * skip;
        }

        if (sortBy && order) {
            defaultFilter.sortBy = sortBy;
            defaultFilter.order = order;
        }

        if (q) {
            const searchFilter: IProductSearchFilter = { ...defaultFilter, q };

            return new DemoAppCmsProductListSearchDataHandler(searchFilter);
        }

        if (category) {
            const { category } = filter;

            return new DemoAppCmsProductListByCategoryDataHandler(category, defaultFilter);
        }

        return new DemoAppCmsProductListDataHandler(defaultFilter);
    }
}

export class DemoAppCmsProductListDataHandlerVisitor implements IDemoAppCmsProductListAdapter<Observable<IProductCollection>> {
    constructor(public readonly productService: DummyJsonProductService) { }

    public visitGetProducts(handler: DemoAppCmsProductListDataHandler): Observable<IProductCollection> {
        return this.productService.getProducts(handler.filter);
    }

    public visitSearchProducts(handler: DemoAppCmsProductListSearchDataHandler): Observable<IProductCollection> {
        return this.productService.searchProducts(handler.filter);
    }

    public visitGetProductsByCategory(handler: DemoAppCmsProductListByCategoryDataHandler): Observable<IProductCollection> {
        return this.productService.getProductsByCategory(handler.category, handler.filter);
    }
}
