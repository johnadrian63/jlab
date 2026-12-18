import {
    Component,
    EventEmitter,
    InputSignal,
    model,
    ModelSignal,
    Output
} from "@angular/core";
import { MatCheckboxChange, MatCheckboxModule } from "@angular/material/checkbox";

import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";

@Component({
    selector: "app-data-display-checkbox",
    templateUrl: "./data.display.checkbox.html",
    imports: [
        MatCheckboxModule
    ]
})
export class DataDisplayCheckboxComponent extends DataDisplayAbstract {
    public readonly id: InputSignal<string> = model<string>("");
    public readonly checked: ModelSignal<boolean> = model<boolean>(false);
    public readonly indeterminate: ModelSignal<boolean> = model<boolean>(false);

    // FIXME refactor this and align with model()
    @Output() public handleSelect: EventEmitter<MatCheckboxChange> = new EventEmitter<MatCheckboxChange>();

    public select(event: MatCheckboxChange): void {
        this.handleSelect.emit(event);
    }

    public override accept<T>(visitor: IDataDisplayVisitor<T>): T {
        return visitor.visitCheckbox(this);
    }
}
