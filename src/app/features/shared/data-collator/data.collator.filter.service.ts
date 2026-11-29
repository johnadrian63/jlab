import { Injectable, signal } from "@angular/core";

@Injectable()
export abstract class DataCollatorFilterService {
    public readonly searchText = signal<string>("");
}
