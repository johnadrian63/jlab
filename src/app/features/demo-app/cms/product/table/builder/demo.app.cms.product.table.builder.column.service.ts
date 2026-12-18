import { Injectable, ViewContainerRef } from "@angular/core";

import { DataDisplayLink } from "../../../../../shared/data-display/link";
import { DataDisplayText } from "../../../../../shared/data-display/text";
import { IProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { DataDisplayNumber } from "../../../../../shared/data-display/number";
import { DataDisplayButton } from "../../../../../shared/data-display/button";
import { DataDisplayTextbox } from "../../../../../shared/data-display/textbox";
import { TableBuilderColumnService } from "../../../../../shared/table-builder";
import { DataDisplayDateTime } from "../../../../../shared/data-display/date-time";
import { DataDisplaySelection } from "../../../../../shared/data-display/selection";
import { DataDisplayThumbnail } from "../../../../../shared/data-display/thumbnail";
import { DataDisplayRadioButton } from "../../../../../shared/data-display/radio-button";
import { DataDisplayCheckboxComponent } from "../../../../../shared/data-display/checkbox";
import { demoAppCmsProductTableBuilderMapper } from "./demo.app.cms.product.table.builder.config";
import { IDataDisplayVisitor } from "../../../../../shared/data-display/data.display.visitor.interface";
import { DataDisplayGalleryComponent, IDataDisplayGallery } from "../../display/gallery/data.display.gallery";
import { DataDisplayTags, IDataDisplayTagsVisitor } from "../../../../../shared/data-display/tags/data.display.tags";
import { DataDisplayRating, IDataDisplayRating } from "../../../../../shared/data-display/rating/data.display.rating";
import { DataDisplayStockStatusComponent, IDataDisplayStockStatus } from "../../display/stock-status/data.display.stock.status.component";
import { DataDisplayCurrency, IDataDisplayCurrency } from "../../../../../shared/data-display/currency/data.display.currency";

@Injectable()
export class DemoAppCmsProductTableBuilderColumnService extends TableBuilderColumnService {
    public handle(vcr: ViewContainerRef, columnKey: keyof IProductAdapter, row: IProductAdapter): void {
        const mapper = demoAppCmsProductTableBuilderMapper.get(columnKey);

        this.render(
            vcr,
            mapper!,
            new DemoAppCmsUserListTableBuilderDataVisitor(
                columnKey,
                row
            )
        );
    }
}

class DemoAppCmsUserListTableBuilderDataVisitor implements
    IDataDisplayVisitor<void>,
    IDataDisplayRating<void>,
    IDataDisplayCurrency<void>,
    IDataDisplayStockStatus<void>,
    IDataDisplayTagsVisitor<void>,
    IDataDisplayGallery<void> {

    constructor(
        private readonly columnKey: keyof IProductAdapter,
        private readonly row: IProductAdapter
    ) { }

    public visitText(component: DataDisplayText): void {
        const value = <string>this.row[this.columnKey];

        component.text.set(value);
    }

    public visitLink(component: DataDisplayLink): void {
        component.text.set(this.row.title);
        component.url.set(`view/${this.row.id}`);
        component.returnUrlEnabled.set(true);
    }

    public visitRating(component: DataDisplayRating): void {
        component.rating.set(this.row.rating);
    }

    public visitCurrency(component: DataDisplayCurrency): void {
        const value = <number>this.row[this.columnKey];

        component.value.set(value);
        component.currency.set("USD");
    }

    public visitStockStatus(component: DataDisplayStockStatusComponent): void {
        component.status.set(this.row.availabilityStatus);
    }

    public visitTags(component: DataDisplayTags): void {
        component.tags.set(this.row.tags);
    }

    public visitGallery(component: DataDisplayGalleryComponent): void {
        component.title.set(this.row.title);
        component.thumbnail.set(this.row.thumbnail);
        component.images.set(this.row.images);
    }

    public visitRadioButton(component: DataDisplayRadioButton): void {
        throw new Error("Method not implemented.");
    }

    public visitSelection(component: DataDisplaySelection): void {
        throw new Error("Method not implemented.");
    }

    public visitCheckbox(component: DataDisplayCheckboxComponent): void {
        throw new Error("Method not implemented.");
    }
    public visitButton(component: DataDisplayButton): void {
        throw new Error("Method not implemented.");
    }

    public visitNumber(component: DataDisplayNumber): void {
        throw new Error("Method not implemented.");
    }

    public visitTextbox(component: DataDisplayTextbox): void {
        throw new Error("Method not implemented.");
    }

    public visitDateTime(component: DataDisplayDateTime): void {
        throw new Error("Method not implemented.");
    }

    public visitThumbnail(component: DataDisplayThumbnail): void {
        throw new Error("Method not implemented.");
    }
}
