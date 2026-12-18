import { Component, model, ModelSignal, signal, WritableSignal } from "@angular/core";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faAsterisk } from "@fortawesome/free-solid-svg-icons";
import { faEye, faEyeSlash } from "@fortawesome/free-regular-svg-icons";

import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";

@Component({
    selector: "app-data-display-masked-field",
    templateUrl: "./data.display.masked.field.html",
    imports: [FaIconComponent],
})
export class DataDisplayMaskedField extends DataDisplayAbstract {
    public readonly value: ModelSignal<string> = model.required();
    public readonly toggled: WritableSignal<boolean> = signal(false)
    public readonly maskIcon = faAsterisk;
    public readonly showIcon = faEye;
    public readonly hideIcon = faEyeSlash;

    public toggle(): void {
        this.toggled.update((toggle: boolean) => !toggle);
    }

    public override accept<T>(visitor: IDataDisplayMaskedFieldVisitor<T>): T {
        return visitor.visitMaskedField(this);
    }
}

export interface IDataDisplayMaskedFieldVisitor<T> extends IDataDisplayVisitor<T> {
    visitMaskedField(component: DataDisplayMaskedField): T;
}
