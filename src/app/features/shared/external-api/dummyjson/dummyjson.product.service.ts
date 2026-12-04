import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { Observable } from "rxjs";

import { IProductCollection } from "./model/product/product.model";
import { IProductDefaultFilter } from "./model/product/product.filter.model";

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
}
