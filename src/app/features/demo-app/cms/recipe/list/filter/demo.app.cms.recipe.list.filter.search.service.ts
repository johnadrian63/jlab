import { Injectable } from "@angular/core";

import { SearchFormRouteService } from "../../../../../shared/search-form/search.form.route.service";

@Injectable()
export class DemoAppCmsRecipeFilterSearchService extends SearchFormRouteService {
    protected override excludedParams: string[] = ["cuisine"];
}
