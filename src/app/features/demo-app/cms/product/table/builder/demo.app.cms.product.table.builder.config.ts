import { ProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { DataDisplayTextComponent } from "../../../../../shared/data-display/text";
import { DataDisplayLinkComponent } from "../../../../../shared/data-display/link";
import { DataDisplayGalleryComponent } from "../../display/gallery/data.display.gallery";
import { DataDisplayTags } from "../../../../../shared/data-display/tags/data.display.tags";
import { DataDisplayRating } from "../../../../../shared/data-display/rating/data.display.rating";
import { ITableBuilderColumnConfig, ITableBuilderColumnHeaderConfig } from "../../../../../shared/table-builder";
import { DataDisplayStockStatusComponent } from "../../display/stock-status/data.display.stock.status.component";
import { TableBuilderDataDisplayHeaderComponent } from "../../../../../shared/table-builder/component/data-display/header";
import { DataDisplayCurrencyComponent } from "../../../../../shared/data-display/currency/data.display.currency.component";

export const demoAppCmsProductTableBuilderHeaderMapper: Map<keyof ProductAdapter, ITableBuilderColumnHeaderConfig>
    = new Map<keyof ProductAdapter, ITableBuilderColumnHeaderConfig>([
        [
            "id",
            {
                label: "Product ID",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "title",
            {
                label: "Title",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "thumbnail",
            {
                label: "Image",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "brand",
            {
                label: "Brand",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "sku",
            {
                label: "SKU",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "availabilityStatus",
            {
                label: "Availability Status",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "category",
            {
                label: "Category",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "tags",
            {
                label: "Tags",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "price",
            {
                label: "Price",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "discountPercentage",
            {
                label: "Discount %",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "stock",
            {
                label: "Stock",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "minimumOrderQuantity",
            {
                label: "Min. Order Qty.",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "shippingInformation",
            {
                label: "Shipping Info",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "warrantyInformation",
            {
                label: "Warranty",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "returnPolicy",
            {
                label: "Return Policy",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],
        [
            "rating",
            {
                label: "Rating",
                renderer: TableBuilderDataDisplayHeaderComponent
            }
        ],

    ]);

export const demoAppCmsProductTableBuilderMapper: Map<keyof ProductAdapter, ITableBuilderColumnConfig>
    = new Map<keyof ProductAdapter, ITableBuilderColumnConfig>([

        [
            "id",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "title",
            {
                renderer: DataDisplayLinkComponent
            }
        ],
        [
            "brand",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "thumbnail",
            {
                renderer: DataDisplayGalleryComponent
            }
        ],
        [
            "sku",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "availabilityStatus",
            {
                renderer: DataDisplayStockStatusComponent
            }
        ],
        [
            "category",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "price",
            {
                renderer: DataDisplayCurrencyComponent
            }
        ],
        [
            "tags",
            {
                renderer: DataDisplayTags
            }
        ],
        [
            "discountPercentage",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "stock",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "minimumOrderQuantity",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "shippingInformation",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "warrantyInformation",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "returnPolicy",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "rating",
            {
                renderer: DataDisplayRating
            }
        ],
    ]);
