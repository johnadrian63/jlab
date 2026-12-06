import { Component } from "@angular/core";

import { TableBuilderComponent } from "../../../../shared/table-builder";
import { SearchForm } from "../../../../shared/search-form/search.form";
import { SearchFormService } from "../../../../shared/search-form/search.form.service";
import { DemoAppCmsProductTableSearchService } from "./filter/demo.app.cms.product.table.search.service";
import { getDemoAppCmsProductTableBuilderProviders } from "./builder/demo.app.cms.product.table.builder.providers";

@Component({
    selector: "app-demo-app-cms-product-table",
    templateUrl: "./demo.app.cms.product.table.html",
    imports: [TableBuilderComponent, SearchForm],
    providers: [
        DemoAppCmsProductTableSearchService,
        {
            provide: SearchFormService,
            useExisting: DemoAppCmsProductTableSearchService
        },
        ...getDemoAppCmsProductTableBuilderProviders()
    ]
})
export class DemoAppCmsProductTable { }
