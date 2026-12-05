import { computed, Injectable } from "@angular/core";

import { DataCollatorSortRouteService } from "../../../../shared/data-collator/sort/data.collator.sort.route.service";

@Injectable()
export class DemoAppCmsRecipeListSortService extends DataCollatorSortRouteService {
    private readonly sortToRatingMap = new Map<string, string>([
        ["rating_desc", "highest_rating"],
        ["rating_asc", "lowest_rating"],
    ]);
    public readonly ratingToSortMap = new Map<string, string[]>([
        ["highest_rating", ["rating", "desc"]],
        ["lowest_rating", ["rating", "asc"]],
    ]);
    public readonly rating = computed<string | undefined>(() => {
        const sortBy = this.sortBy;
        const order = this.order;

        return this.sortToRatingMap.get(`${sortBy}_${order}`);
    });

    protected override sortableKeys: string[] = ["rating"];

    public override init(): void {
        // initialize logic
    }

    public override reset(): void {
        // do nothing
    }
}