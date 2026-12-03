import { inject, Injectable } from "@angular/core";
import { ActivatedRoute, ParamMap, Params, Router } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";
import { map } from "rxjs";

import { SearchFormService } from "./search.form.service";

@Injectable()
export abstract class SearchFormRouteService extends SearchFormService {

    public get searchText(): string {
        return this.paramsModel()[this.searchTextKey] ?? "";
    }

    protected excludedParams: string[] = [];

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
        const queryParams = this.activatedRoute.snapshot.queryParams;

        const filteredParams: Params = {};

        for (let key of Object.keys(queryParams)) {
            if (this.excludedParams.includes(key)) {
                filteredParams[key] = undefined;
            }
        }

        filteredParams[this.searchTextKey] = searchText ? searchText : undefined;

        this.router.navigate([], {
            queryParams: {
                ...filteredParams
            },
            queryParamsHandling: "merge",
        });
    }
}
