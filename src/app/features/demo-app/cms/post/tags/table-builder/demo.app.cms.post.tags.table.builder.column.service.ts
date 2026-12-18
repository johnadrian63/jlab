import { Injectable, ViewContainerRef } from "@angular/core";

import { IPostTagAdapter } from "../demo.app.cms.post.tags.adapter";
import { DataDisplayText } from "../../../../../shared/data-display/text";
import { DataDisplayLink } from "../../../../../shared/data-display/link";
import { DataDisplayButton } from "../../../../../shared/data-display/button";
import { DataDisplayNumber } from "../../../../../shared/data-display/number";
import { DataDisplayTextbox } from "../../../../../shared/data-display/textbox";
import { TableBuilderColumnService } from "../../../../../shared/table-builder";
import { DataDisplayDateTime } from "../../../../../shared/data-display/date-time";
import { DataDisplayThumbnail } from "../../../../../shared/data-display/thumbnail";
import { DataDisplaySelection } from "../../../../../shared/data-display/selection";
import { DataDisplayRadioButton } from "../../../../../shared/data-display/radio-button";
import { DataDisplayCheckboxComponent } from "../../../../../shared/data-display/checkbox";
import { demoAppCmsPostTagsTableBuilderMapper } from "./demo.app.cms.post.tags.table.builder.config";
import { IDataDisplayVisitor } from "../../../../../shared/data-display/data.display.visitor.interface";

@Injectable()
export class DemoAppCmsPostTagsTableBuilderColumnService extends TableBuilderColumnService {
    public override handle(vcr: ViewContainerRef, columnKey: keyof IPostTagAdapter, row: IPostTagAdapter, rowIndex?: number): void {
        const mapper = demoAppCmsPostTagsTableBuilderMapper.get(columnKey);

        this.render(
            vcr,
            mapper!,
            new DemoAppCmsPostListTableBuilderColumnDataVisitor(
                columnKey,
                row
            )
        );
    }
}

export class DemoAppCmsPostListTableBuilderColumnDataVisitor implements IDataDisplayVisitor<void> {
    constructor(
        protected readonly columnKey: keyof IPostTagAdapter,
        protected readonly row: IPostTagAdapter
    ) { }

    public visitText(component: DataDisplayText): void {
        const value = <string>this.row[this.columnKey];

        component.text.set(value);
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

    public visitLink(component: DataDisplayLink): void {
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