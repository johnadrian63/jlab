import { IProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { DataDisplayTextComponent } from "../../../../../shared/data-display/text";
import { DataDisplayLinkComponent } from "../../../../../shared/data-display/link";
import { DataDisplayGalleryComponent } from "../../display/gallery/data.display.gallery";
import { DataDisplayTags } from "../../../../../shared/data-display/tags/data.display.tags";
import { DataDisplayRating } from "../../../../../shared/data-display/rating/data.display.rating";
import { ITableBuilderColumnConfig, ITableBuilderColumnHeaderConfig } from "../../../../../shared/table-builder";
import { DataDisplayStockStatusComponent } from "../../display/stock-status/data.display.stock.status.component";
import { TableBuilderDataDisplayHeaderComponent } from "../../../../../shared/table-builder/component/data-display/header";
import { DataDisplayCurrencyComponent } from "../../../../../shared/data-display/currency/data.display.currency.component";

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
                renderer: DataDisplayCurrencyComponent
            }
        ],
        [
            "discountedPrice",
            {
                renderer: DataDisplayCurrencyComponent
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
            "brand",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "sku",
            {
                renderer: DataDisplayTextComponent
            }
        ],
        [
            "category",
            {
                renderer: DataDisplayTextComponent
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
