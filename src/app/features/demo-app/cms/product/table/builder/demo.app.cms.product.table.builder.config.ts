import { IProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { DataDisplayText } from "../../../../../shared/data-display/text";
import { DataDisplayLink } from "../../../../../shared/data-display/link";
import { DataDisplayGalleryComponent } from "../../display/gallery/data.display.gallery";
import { DataDisplayTags } from "../../../../../shared/data-display/tags/data.display.tags";
import { DataDisplayRating } from "../../../../../shared/data-display/rating/data.display.rating";
import { DataDisplayCurrency } from "../../../../../shared/data-display/currency/data.display.currency";
import { ITableBuilderColumnConfig, ITableBuilderColumnHeaderConfig } from "../../../../../shared/table-builder";
import { DataDisplayStockStatusComponent } from "../../display/stock-status/data.display.stock.status.component";
import { TableBuilderDataDisplayHeaderComponent } from "../../../../../shared/table-builder/component/data-display/header";

export const demoAppCmsProductTableBuilderHeaderMapper: Map<keyof IProductAdapter, ITableBuilderColumnHeaderConfig>
    = new Map<keyof IProductAdapter, ITableBuilderColumnHeaderConfig>([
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
            "availabilityStatus",
            {
                label: "Availability Status",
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
            "discountedPrice",
            {
                label: "Discounted Price",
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

export const demoAppCmsProductTableBuilderMapper: Map<keyof IProductAdapter, ITableBuilderColumnConfig>
    = new Map<keyof IProductAdapter, ITableBuilderColumnConfig>([

        [
            "id",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "title",
            {
                renderer: DataDisplayLink
            }
        ],
        [
            "thumbnail",
            {
                renderer: DataDisplayGalleryComponent
            }
        ],
        [
            "availabilityStatus",
            {
                renderer: DataDisplayStockStatusComponent
            }
        ],
        [
            "price",
            {
                renderer: DataDisplayCurrency
            }
        ],
        [
            "discountedPrice",
            {
                renderer: DataDisplayCurrency
            }
        ],
        [
            "discountPercentage",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "stock",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "brand",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "sku",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "category",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "tags",
            {
                renderer: DataDisplayTags
            }
        ],
        [
            "minimumOrderQuantity",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "shippingInformation",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "warrantyInformation",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "returnPolicy",
            {
                renderer: DataDisplayText
            }
        ],
        [
            "rating",
            {
                renderer: DataDisplayRating
            }
        ],
    ]);
