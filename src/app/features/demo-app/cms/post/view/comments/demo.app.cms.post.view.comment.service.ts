import { computed, inject, Injectable, InputSignal, linkedSignal, resource, ResourceRef, Signal } from "@angular/core";
import { lastValueFrom } from "rxjs";

import { createRegistry } from "../../../../../shared/util/registry";
import { IPageOptions } from "../../../../../shared/external-api/dummyjson/model/filter.model";
import { IPostCommentAdapter, PostCommentAdapter } from "./demo.app.cms.post.view.comment.adapter";
import { DemoAppCmsPostViewPaginationService } from "./demo.app.cms.post.view.comment.pagination.service";
import { DummyJsonPostService } from "../../../../../shared/external-api/dummyjson/dummyjson.post.service";
import { DataCollatorPagedService, IDataCollatorPaged, toPaged } from "../../../../../shared/data-collator/data.collator.paged.service";

interface IInputDeps {
    postId: InputSignal<number>;
}

interface IPOstCommentResourceParam {
    postId: number;
    pageOptions: IPageOptions;
}

@Injectable()
export class DemoAppCmsPostViewCommentService extends DataCollatorPagedService<IPostCommentAdapter> {
    public override count: Signal<number> = computed(() => {
        return this.value?.count ?? 0;
    });

    public override get items(): IPostCommentAdapter[] {
        return this._items();
    }

    protected override resource: ResourceRef<IDataCollatorPaged<IPostCommentAdapter> | undefined> = resource({
        params: () => {
            const inputDeps = this.registry.read();

            if (!inputDeps) {
                return undefined;
            }

            return {
                postId: inputDeps.postId(),
                pageOptions: {
                    skip: this.paginationService.page,
                    limit: this.paginationService.pageSize,
                },
            };
        },
        loader: ({ params }) => this.fetchData(params)
    });

    public readonly _items = linkedSignal<IDataCollatorPaged<IPostCommentAdapter> | undefined, IPostCommentAdapter[]>({
        source: () => this.resource.value(),
        computation: (newOptions, previous) => {
            const previousValues = previous?.value ?? [];
            const items = newOptions?.items ?? [];

            return [...previousValues, ...items];
        }
    });

    constructor() {
        super();

        this.paginationService.bindCount(this.count);
    }

    private readonly registry = createRegistry<IInputDeps>();
    private readonly postService: DummyJsonPostService = inject<DummyJsonPostService>(DummyJsonPostService);
    private readonly paginationService: DemoAppCmsPostViewPaginationService = inject<DemoAppCmsPostViewPaginationService>(DemoAppCmsPostViewPaginationService);

    private async fetchData(params: IPOstCommentResourceParam): Promise<IDataCollatorPaged<IPostCommentAdapter>> {
        const pageOptions = params.pageOptions;
        const request = this.postService.getComments(params.postId, {
            ...params.pageOptions,
            skip: pageOptions.limit! * pageOptions.skip!
        });
        const result = await lastValueFrom(request);

        const comments: IPostCommentAdapter[] = [];

        for (let comment of result.comments) {
            comments.push(new PostCommentAdapter(comment));
        }

        return toPaged(comments, result.total);
    }

    public registerSignalDeps(deps: IInputDeps): void {
        this.registry.register(deps);
    }

    public reset(): void {
        // cleanup logic
    }
}
