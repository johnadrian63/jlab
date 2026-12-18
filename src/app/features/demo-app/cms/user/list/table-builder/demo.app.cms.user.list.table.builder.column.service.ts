import { Injectable, ViewContainerRef } from "@angular/core";

import { IUserAdapter } from "../../demo.app.cms.user.model.adapter";
import { DataDisplayLink } from "../../../../../shared/data-display/link";
import { DataDisplayText } from "../../../../../shared/data-display/text";
import { DataDisplayNumber } from "../../../../../shared/data-display/number";
import { DataDisplayButton } from "../../../../../shared/data-display/button";
import { TableBuilderColumnService } from "../../../../../shared/table-builder";
import { DataDisplayTextbox } from "../../../../../shared/data-display/textbox";
import { DataDisplayDateTime } from "../../../../../shared/data-display/date-time";
import { DataDisplayThumbnail } from "../../../../../shared/data-display/thumbnail";
import { DataDisplaySelection } from "../../../../../shared/data-display/selection";
import { DataDisplayRadioButton } from "../../../../../shared/data-display/radio-button";
import { DataDisplayCheckboxComponent } from "../../../../../shared/data-display/checkbox";
import { IDataDisplayVisitor } from "../../../../../shared/data-display/data.display.visitor.interface";
import { demoAppCmsUserListTableBuilderMapper } from "./demo.app.cms.user.list.table.builder.config";
import { DemoAppCmsUserDisplayRole, IDemoAppCmsUserDisplayRoleVisitor } from "../../display/role/demo.app.cms.user.display.role";
import { DemoAppCmsUserDisplayFullName, IDemoAppCmsUserDisplayFullNameVisitor } from "../../display/full-name/demo.app.cms.user.display.full.name";
import { DataDisplayMaskedField, IDataDisplayMaskedFieldVisitor } from "../../../../../shared/data-display/masked-field/data.display.masked.field";

@Injectable()
export class DemoAppCmsUserListTableBuilderColumnService extends TableBuilderColumnService {
    public handle(vcr: ViewContainerRef, columnKey: keyof IUserAdapter, row: IUserAdapter): void {
        const mapper = demoAppCmsUserListTableBuilderMapper.get(columnKey);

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
    IDemoAppCmsUserDisplayRoleVisitor<void>,
    IDemoAppCmsUserDisplayFullNameVisitor<void>,
    IDataDisplayMaskedFieldVisitor<void> {

    constructor(
        private readonly columnKey: keyof IUserAdapter,
        private readonly row: IUserAdapter
    ) { }

    public visitText(component: DataDisplayText): void {
        const value = <string>this.row[this.columnKey];

        component.text.set(value);
    }

    public visitRole(component: DemoAppCmsUserDisplayRole): void {
        component.role.set(this.row.role);
    }

    public visitFullName(component: DemoAppCmsUserDisplayFullName): void {
        component.name.set(this.row.fullName);
        component.imageUrl.set(this.row.image);
        component.url.set(`view/${this.row.id}`);
        component.classes = "rounded-full border-2 overflow-hidden";
    }

    public visitMaskedField(component: DataDisplayMaskedField): void {
        component.value.set(this.row.password);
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
