import { computed, Injectable } from "@angular/core";

import { DataCollatorSortRouteService } from "../../../../shared/data-collator/sort/data.collator.sort.route.service";

@Injectable()
export class DemoAppCmsProductListSortService extends DataCollatorSortRouteService {
    private readonly sortToRatingMap = new Map<string, string>([
        ["meta.createdAt_desc", "newest_product"],
        ["price_desc", "highest_price"],
        ["price_asc", "lowest_price"],
        ["highest_rating", "highest"],
    ]);
    public readonly ratingToSortMap = new Map<string, string[]>([
        ["newest_product", ["meta.createdAt", "desc"]],
        ["highest_price", ["price", "desc"]],
        ["lowest_price", ["price", "asc"]],
        ["highest_rating", ["rating", "desc"]],
    ]);
    public readonly sort = computed<string | undefined>(() => {
        const sortBy = this.sortBy;
        const order = this.order;

        return this.sortToRatingMap.get(`${sortBy}_${order}`);
    });

    protected override sortableKeys: string[] = ["rating", "price", "meta.createdAt"];

    public override init(): void {
        // initialize logic
    }

    public override reset(): void {
        // do nothing
    }
}