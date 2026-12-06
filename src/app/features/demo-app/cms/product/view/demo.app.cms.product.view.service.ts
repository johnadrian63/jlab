import { inject, Injectable, InputSignal, resource, ResourceRef } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute } from "@angular/router";
import { lastValueFrom } from "rxjs";

import { createRegistry } from "../../../../shared/util/registry";
import { IProductAdapter, ProductAdapter } from "../demo.app.cms.product.model.adapter";
import { DataCollatorService } from "../../../../shared/data-collator/data.collator.service";
import { DummyJsonProductService } from "../../../../shared/external-api/dummyjson/dummyjson.product.service";

interface IProductResourceParam {
    productId: number;
}

interface IInputDeps {
    productId: InputSignal<number>;
}

@Injectable()
export class DemoAppCmsProductViewService extends DataCollatorService<IProductAdapter> {

    protected override resource: ResourceRef<IProductAdapter | undefined> = resource({
        params: () => {
            const productId = this.params()["id"];

            if (!productId) {
                return undefined;
            }

            return { productId };
        },
        loader: ({ params }) => this.fetchData(params)
    });

    private readonly productService: DummyJsonProductService = inject(DummyJsonProductService);
    private readonly registry = createRegistry<IInputDeps>();
    public readonly activatedRoute = inject<ActivatedRoute>(ActivatedRoute);

    public readonly params = toSignal(this.activatedRoute.params, {
        initialValue: { id: undefined }
    });

    protected async fetchData(params: IProductResourceParam): Promise<IProductAdapter> {
        const request = this.productService.getProduct(params.productId);
        const result = await lastValueFrom(request);

        return new ProductAdapter(result);
    }

    public registerSignalDeps(deps: IInputDeps): void {
        this.registry.register(deps);
    }

    public override reset(): void {
        // do nothing
    }
}
