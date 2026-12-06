import { Injectable, ViewContainerRef } from "@angular/core";

import { IProductAdapter } from "../../demo.app.cms.product.model.adapter";
import { TableBuilderColumnService } from "../../../../../shared/table-builder";
import { DataDisplayTextComponent } from "../../../../../shared/data-display/text";
import { DataDisplayLinkComponent } from "../../../../../shared/data-display/link";
import { DataDisplayNumberComponent } from "../../../../../shared/data-display/number";
import { DataDisplayButtonComponent } from "../../../../../shared/data-display/button";
import { DataDisplayTextboxComponent } from "../../../../../shared/data-display/textbox";
import { DataDisplayCheckboxComponent } from "../../../../../shared/data-display/checkbox";
import { DataDisplayDateTimeComponent } from "../../../../../shared/data-display/date-time";
import { DataDisplaySelectionComponent } from "../../../../../shared/data-display/selection";
import { DataDisplayThumbnailComponent } from "../../../../../shared/data-display/thumbnail";
import { DataDisplayRadioButtonComponent } from "../../../../../shared/data-display/radio-button";
import { demoAppCmsProductTableBuilderMapper } from "./demo.app.cms.product.table.builder.config";
import { IDataDisplayVisitor } from "../../../../../shared/data-display/data.display.visitor.interface";
import { DataDisplayGalleryComponent, IDataDisplayGallery } from "../../display/gallery/data.display.gallery";
import { DataDisplayTags, IDataDisplayTagsVisitor } from "../../../../../shared/data-display/tags/data.display.tags";
import { DataDisplayRating, IDataDisplayRating } from "../../../../../shared/data-display/rating/data.display.rating";
import { DataDisplayStockStatusComponent, IDataDisplayStockStatus } from "../../display/stock-status/data.display.stock.status.component";
import { DataDisplayCurrencyComponent, IDataDisplayCurrency } from "../../../../../shared/data-display/currency/data.display.currency.component";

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

    public visitText(component: DataDisplayTextComponent): void {
        const value = <string>this.row[this.columnKey];

        component.text.set(value);
    }

    public visitLink(component: DataDisplayLinkComponent): void {
        component.text.set(this.row.title);
        component.url.set(`view/${this.row.id}`);
        component.returnUrlEnabled.set(true);
    }

    public visitRating(component: DataDisplayRating): void {
        component.rating.set(this.row.rating);
    }

    public visitCurrency(component: DataDisplayCurrencyComponent): void {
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

    public visitRadioButton(component: DataDisplayRadioButtonComponent): void {
        throw new Error("Method not implemented.");
    }

    public visitSelection(component: DataDisplaySelectionComponent): void {
        throw new Error("Method not implemented.");
    }

    public visitCheckbox(component: DataDisplayCheckboxComponent): void {
        throw new Error("Method not implemented.");
    }
    public visitButton(component: DataDisplayButtonComponent): void {
        throw new Error("Method not implemented.");
    }

    public visitNumber(component: DataDisplayNumberComponent): void {
        throw new Error("Method not implemented.");
    }

    public visitTextbox(component: DataDisplayTextboxComponent): void {
        throw new Error("Method not implemented.");
    }

    public visitDateTime(component: DataDisplayDateTimeComponent): void {
        throw new Error("Method not implemented.");
    }

    public visitThumbnail(component: DataDisplayThumbnailComponent): void {
        throw new Error("Method not implemented.");
    }
}
