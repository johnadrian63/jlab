import { Component, inject, Signal } from "@angular/core";
import { FieldTree, FormField, FormRoot } from "@angular/forms/signals";

import { ISearchForm } from "./search.form.model";
import { SearchFormService } from "./search.form.service";

@Component({
    selector: "app-search-form",
    templateUrl: "./search.form.html",
    imports: [FormRoot, FormField]
})
export class SearchForm {

    public get placeholder(): Signal<string> {
        return this.searchFormService.placeholder.asReadonly();
    }

    public get searchForm(): FieldTree<ISearchForm> {
        return this.searchFormService.searchForm;
    }

    private readonly searchFormService: SearchFormService = inject<SearchFormService>(SearchFormService);
}
