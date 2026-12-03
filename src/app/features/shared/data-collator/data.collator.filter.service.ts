import { Injectable } from "@angular/core";

@Injectable()
export abstract class DataCollatorFilterService<T> {
    protected createFilter(filter: T): T {
        return filter;
    }
}
