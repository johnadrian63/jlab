import { Component } from "@angular/core";

import { TableBuilderComponent } from "../../../../shared/table-builder";
import { getDemoAppCmsProductCategoryTableBuilderProviders } from "./table-builder/demo.app.cms.product.category.table.builder.providers";

@Component({
    selector: "app-demo-app-cms-product-category",
    templateUrl: "./demo.app.cms.product.category.html",
    imports: [TableBuilderComponent],
    providers: [
        ...getDemoAppCmsProductCategoryTableBuilderProviders()
    ]
})
export class DemoAppCmsProductCategory { }
