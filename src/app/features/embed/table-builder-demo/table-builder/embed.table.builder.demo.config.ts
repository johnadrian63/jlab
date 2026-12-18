import { DataDisplayText } from "../../../shared/data-display/text";
import { DataDisplayThumbnail } from "../../../shared/data-display/thumbnail";
import { IUserAdapter } from "../../../poc/table-builder/poc.table.builder.model";
import { ITableBuilderColumnConfig, ITableBuilderColumnHeaderConfig } from "../../../shared/table-builder";
import { TableBuilderDataDisplayHeaderComponent } from "../../../shared/table-builder/component/data-display/header";

export const embedTableBuilderHeaderMapper: Map<keyof IUserAdapter, ITableBuilderColumnHeaderConfig>
    = new Map<keyof IUserAdapter, ITableBuilderColumnHeaderConfig>([
        [
            "id",
            {
                label: "User ID",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "firstName",
            {
                label: "First name",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "lastName",
            {
                label: "Last name",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "age",
            {
                label: "Age",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "gender",
            {
                label: "Gender",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "email",
            {
                label: "Email",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "image",
            {
                label: "Image",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
    ]);


export const embedTableBuilderMapper: Map<keyof IUserAdapter, ITableBuilderColumnConfig>
    = new Map<keyof IUserAdapter, ITableBuilderColumnConfig>([
        [
            "id",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "firstName",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "lastName",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "age",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "gender",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "email",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "image",
            {
                renderer: DataDisplayThumbnail
            }
        ],
    ]);
