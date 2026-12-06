import { Component } from "@angular/core";

import { TableBuilderComponent } from "../../../../shared/table-builder";
import { getDemoAppCmsProductTableBuilderProviders } from "./builder/demo.app.cms.product.table.builder.providers";

@Component({
    selector: "app-demo-app-cms-product-table",
    templateUrl: "./demo.app.cms.product.table.html",
    imports: [TableBuilderComponent],
    providers: [
        ...getDemoAppCmsProductTableBuilderProviders()
    ]
})
export class DemoAppCmsProductTable { }
