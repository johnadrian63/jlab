import { computed, inject, Injectable, Signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";

import { DataCollatorFilterService } from "../../../../../shared/data-collator/data.collator.filter.service";

interface IProductFilter {
    category: Signal<string | undefined>;
}

@Injectable()
export class DemoAppCmsProductFilterService extends DataCollatorFilterService<IProductFilter> {
    public readonly filter = this.createFilter({
        category: computed(() => this.queryParamsSignal()?.get("category") || undefined),
    });

    private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private readonly queryParamsSignal = toSignal(this.activatedRoute.queryParamMap);
}