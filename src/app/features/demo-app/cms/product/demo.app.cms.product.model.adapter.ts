import { ITableBuilderRowData } from "../../../shared/table-builder";
import { IProduct, IProductDimension, IProductMeta, IProductReview } from "../../../shared/external-api/dummyjson/model/product/product.model";

export class ProductAdapter implements IProduct, ITableBuilderRowData {

    public get rowId(): number {
        return this.data.id;
    }

    public get id(): number {
        return this.data.id;
    }

    public get title(): string {
        return this.data.title;
    }

    public get description(): string {
        return this.data.description;
    }

    public get category(): string {
        return this.data.category;
    }

    public get price(): number {
        return this.data.price;
    }

    public get discountPercentage(): number {
        return this.data.discountPercentage;
    }

    public get rating(): number {
        return this.data.rating;
    }

    public get stock(): number {
        return this.data.stock;
    }

    public get tags(): string[] {
        return this.data.tags;
    }

    public get brand(): string {
        return this.data.brand;
    }

    public get sku(): string {
        return this.data.sku;
    }

    public get weight(): number {
        return this.data.weight;
    }

    public get dimensions(): IProductDimension {
        return this.data.dimensions;
    }

    public get warrantyInformation(): string {
        return this.data.warrantyInformation;
    }

    public get shippingInformation(): string {
        return this.data.shippingInformation;
    }

    public get availabilityStatus(): string {
        return this.data.availabilityStatus;
    }

    public get reviews(): IProductReview[] {
        return this.data.reviews;
    }

    public get returnPolicy(): string {
        return this.data.returnPolicy;
    }

    public get minimumOrderQuantity(): number {
        return this.data.minimumOrderQuantity;
    }

    public get meta(): IProductMeta {
        return this.data.meta;
    }

    public get images(): string[] {
        return this.data.images;
    }

    public get thumbnail(): string {
        return this.data.thumbnail;
    }

    constructor(private readonly data: IProduct) { }
}
