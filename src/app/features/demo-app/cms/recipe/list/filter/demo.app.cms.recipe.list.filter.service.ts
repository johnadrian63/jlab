import { computed, inject, Injectable, Signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";

import { DataCollatorFilterService } from "../../../../../shared/data-collator/data.collator.filter.service";

interface IRecipeFilter {
    cuisine: Signal<string | undefined>;
}

@Injectable()
export class DemoAppCmsRecipeFilterService extends DataCollatorFilterService<IRecipeFilter> {
    public readonly filter = this.createFilter({
        cuisine: computed(() => this.queryParamsSignal()?.get("cuisine") || undefined),
    });

    private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private readonly queryParamsSignal = toSignal(this.activatedRoute.queryParamMap);
}