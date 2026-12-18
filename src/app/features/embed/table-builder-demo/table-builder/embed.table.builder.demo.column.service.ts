import { Injectable, ViewContainerRef } from "@angular/core";

import { DataDisplayText } from "../../../shared/data-display/text";
import { DataDisplayLink } from "../../../shared/data-display/link";
import { DataDisplayButton } from "../../../shared/data-display/button";
import { DataDisplayNumber } from "../../../shared/data-display/number";
import { DataDisplayTextbox } from "../../../shared/data-display/textbox";
import { TableBuilderColumnService } from "../../../shared/table-builder";
import { embedTableBuilderMapper } from "./embed.table.builder.demo.config";
import { DataDisplayDateTime } from "../../../shared/data-display/date-time";
import { DataDisplayThumbnail } from "../../../shared/data-display/thumbnail";
import { DataDisplaySelection } from "../../../shared/data-display/selection";
import { IUserAdapter } from "../../../poc/table-builder/poc.table.builder.model";
import { DataDisplayRadioButton } from "../../../shared/data-display/radio-button";
import { DataDisplayCheckboxComponent } from "../../../shared/data-display/checkbox";
import { IDataDisplayVisitor } from "../../../shared/data-display/data.display.visitor.interface";

@Injectable()
export class EmbedTableBuilderColumnService extends TableBuilderColumnService {
    public handle(vcr: ViewContainerRef, columnKey: keyof IUserAdapter, row: IUserAdapter): void {
        const mapper = embedTableBuilderMapper.get(columnKey);

        this.render(
            vcr,
            mapper!,
            new BadgeManagerListTableBuilderColumnDataVisitor(
                columnKey,
                row
            )
        );
    }
}

class BadgeManagerListTableBuilderColumnDataVisitor implements IDataDisplayVisitor<void> {
    constructor(
        private readonly columnKey: keyof IUserAdapter,
        private readonly row: IUserAdapter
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
        const value = <string>this.row[this.columnKey];

        component.url.set(value);
        component.height.set("70");
        component.width.set("70");
    }
}
