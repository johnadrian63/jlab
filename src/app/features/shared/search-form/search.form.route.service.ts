import { inject, Injectable } from "@angular/core";
import { ActivatedRoute, ParamMap, Router } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import { map } from "rxjs";

import { SearchFormService } from "./search.form.service";

@Injectable()
export abstract class SearchFormRouteService extends SearchFormService {

    public get searchText(): string {
        return this.paramsModel()[this.searchTextKey] ?? "";
    }

    private readonly router: Router = inject<Router>(Router);
    private readonly activatedRoute: ActivatedRoute = inject<ActivatedRoute>(ActivatedRoute);
    private readonly paramsModel = toSignal(
        this.activatedRoute
            .queryParamMap
            .pipe(map((params: ParamMap) => {
                const searchText = params.get(this.searchTextKey);

                this.setValue(searchText!);

                return {
                    searchText
                };
            })),
        {
            requireSync: true
        }
    );

    public override handleSearch(searchText: string): void {
        this.router.navigate([], {
            queryParams: {
                [this.searchTextKey]: searchText || undefined
            },
            queryParamsHandling: "merge",
        });
    }
}
