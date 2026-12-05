import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Observable } from "rxjs";

import { IProduct, IProductCollection } from "./model/product/product.model";
import { IProductCategory } from "./model/product/product.category.model";
import { IProductDefaultFilter, IProductSearchFilter } from "./model/product/product.filter.model";

@Service()
export class DummyJsonProductService {
    private readonly apiUrl = "https://dummyjson.com/products";
    private readonly httpClient: HttpClient = inject<HttpClient>(HttpClient);

    public getProducts(filter: IProductDefaultFilter): Observable<IProductCollection> {
        return this.httpClient.get<IProductCollection>(this.apiUrl, {
            params: {
                ...filter
            }
        });
    }

    public getProduct(productId: number): Observable<IProduct> {
        return this.httpClient.get<IProduct>(`${this.apiUrl}/${productId}`);
    }

    public searchProducts(filter: IProductSearchFilter): Observable<IProductCollection> {
        return this.httpClient.get<IProductCollection>(`${this.apiUrl}/search`, {
            params: {
                ...filter
            }
        });
    }

    public getProductsByCategory(category: string, filter: IProductDefaultFilter): Observable<IProductCollection> {
        return this.httpClient.get<IProductCollection>(`${this.apiUrl}/category/${category}`, {
            params: {
                ...filter
            }
        });
    }

    public getCategories(): Observable<IProductCategory[]> {
        return this.httpClient.get<IProductCategory[]>(`${this.apiUrl}/categories`);
    }
}
