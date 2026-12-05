
import { IProductCategoryAdapter } from "../demo.app.cms.post.category.adapter";
import { DataDisplayTextComponent } from "../../../../../shared/data-display/text";
import { ITableBuilderColumnConfig, ITableBuilderColumnHeaderConfig } from "../../../../../shared/table-builder";
import { TableBuilderDataDisplayHeaderComponent } from "../../../../../shared/table-builder/component/data-display/header";

export const demoAppCmsProductCategoryTableBuilderHeaderMapper: Map<keyof IProductCategoryAdapter, ITableBuilderColumnHeaderConfig>
    = new Map<keyof IProductCategoryAdapter, ITableBuilderColumnHeaderConfig>([
        [
            "name",
            {
                label: "Name",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "slug",
            {
                label: "Slug",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "url",
            {
                label: "Url",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
    ]);

export const demoAppCmsProductCategoryTableBuilderMapper: Map<keyof IProductCategoryAdapter, ITableBuilderColumnConfig>
    = new Map<keyof IProductCategoryAdapter, ITableBuilderColumnConfig>([
        [
            "name",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "slug",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "url",
            {
                renderer: DataDisplayTextComponent
            }
        ],
    ]);
