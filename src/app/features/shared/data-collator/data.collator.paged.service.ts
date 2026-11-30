import { Injectable, Signal } from "@angular/core";

import { DataCollatorService } from "./data.collator.service";

export interface IDataCollatorPaged<T> {
    items: T[];
    count: number;
}

export function toPaged<T>(items: T[], count: number): IDataCollatorPaged<T> {
    return {
        items,
        count
    };
}

@Injectable()
export abstract class DataCollatorPagedService<T> extends DataCollatorService<IDataCollatorPaged<T>> {
    public abstract count: Signal<number>;

    public get items(): T[] {
        return this.value?.items ?? [];
    }
}