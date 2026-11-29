import { Injectable, linkedSignal, signal } from "@angular/core";
import { form } from "@angular/forms/signals";

import { ISearchForm } from "./search.form.model";

@Injectable()
export abstract class SearchFormService {

    public get searchTextKey(): keyof ISearchForm {
        return "searchText";
    }

    private readonly searchModel = linkedSignal<ISearchForm>(() => ({
        [this.searchTextKey]: ""
    }));

    public readonly searchForm = form<ISearchForm>(this.searchModel, {
        submission: {
            action: async (field) => {
                const searchText = field.searchText().value();

                this.handleSearch(searchText);
            }
        }
    });

    public readonly placeholder = signal<string>("Search");

    public abstract handleSearch(searchText: string): void;

    public setValue(value: string): void {
        this.searchModel.set({ searchText: value });
    }
}
