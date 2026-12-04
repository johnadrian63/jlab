export interface IProduct {
    id: number;
    title: string;
    description: string;
    category: string,
    price: number,
    discountPercentage: number,
    rating: number,
    stock: number,
    tags: string[],
    brand: string,
    sku: string;
    weight: number,
    dimensions: IProductDimension,
    warrantyInformation: string;
    shippingInformation: string;
    availabilityStatus: string;
    reviews: IProductReview[],
    returnPolicy: string;
    minimumOrderQuantity: number;
    meta: IProductMeta,
    images: string[];
    thumbnail: string;
}

export interface IProductDimension {
    width: number;
    height: number;
    depth: number;
}

export interface IProductReview {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
}

export interface IProductMeta {
    createdAt: string;
    updatedAt: string;
    barcode: string;
    qrCode: string;
}

export interface IProductCollection {
    products: IProduct[];
    limit: number;
    skip: number;
    total: number;
}