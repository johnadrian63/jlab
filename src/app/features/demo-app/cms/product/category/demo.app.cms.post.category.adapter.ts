import { ITableBuilderRowData } from "../../../../shared/table-builder";
import { IProductCategory } from "../../../../shared/external-api/dummyjson/model/product/product.category.model";

export interface IProductCategoryAdapter extends ITableBuilderRowData, IProductCategory { }

export class ProductCategoryAdapter implements IProductCategoryAdapter {

    public get rowId(): string | number {
        return this.data.name;
    }

    public get slug(): string {
        return this.data.slug;
    }

    public get name(): string {
        return this.data.name;
    }

    public get url(): string {
        return this.data.url;
    }

    constructor(private readonly data: IProductCategory) { }
}
