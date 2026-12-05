import { Injectable } from "@angular/core";

import { SearchFormRouteService } from "../../../../../shared/search-form/search.form.route.service";

@Injectable()
export class DemoAppCmsProductFilterSearchService extends SearchFormRouteService {
    protected override excludedParams: string[] = ["category"];
}
