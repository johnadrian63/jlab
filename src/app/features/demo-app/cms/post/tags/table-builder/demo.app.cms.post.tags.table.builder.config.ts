
import { IPostTagAdapter } from "../demo.app.cms.post.tags.adapter";
import { DataDisplayTextComponent } from "../../../../../shared/data-display/text";
import { ITableBuilderColumnConfig, ITableBuilderColumnHeaderConfig } from "../../../../../shared/table-builder";
import { TableBuilderDataDisplayHeaderComponent } from "../../../../../shared/table-builder/component/data-display/header";

export const demoAppCmsPostTagsTableBuilderHeaderMapper: Map<keyof IPostTagAdapter, ITableBuilderColumnHeaderConfig>
    = new Map<keyof IPostTagAdapter, ITableBuilderColumnHeaderConfig>([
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

export const demoAppCmsPostTagsTableBuilderMapper: Map<keyof IPostTagAdapter, ITableBuilderColumnConfig>
    = new Map<keyof IPostTagAdapter, ITableBuilderColumnConfig>([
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
