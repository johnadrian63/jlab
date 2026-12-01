import { get } from "lodash-es";
import { Component, input, Input } from "@angular/core";

import { MODE_ON, RungCell } from "../rung-util";

@Component({
    selector: "app-rung-cell",
    templateUrl: "./rung-cell.component.html",
    styleUrl: "./rung-cell.component.css",
})
export class RungCellComponent {
    public readonly cell = input.required<RungCell>();
    @Input() showLabel: boolean = false;
    @Input() showRung: boolean = true;

    getCell(): RungCell {
        return this.cell();
    }

    isOn(): boolean {
        return get(this.getCell(), "mode") === MODE_ON && this.isShowRung();
    }

    getRow(): number {
        return get(this.getCell(), "row")!;
    }

    getColumn(): number {
        return get(this.getCell(), "column")!;
    }

    getLeftWidth(): string {
        return this.cell().left + "%";
    }

    getRightWidth(): string {
        return this.cell().right + "%";
    }

    borderRightColor(): string | undefined {
        return get(
            this.getCell(),
            "borderColorRight",
            get(this.getCell(), "borderColorRightBottom")
        );
    }

    borderLeftColor(): string | undefined {
        return get(
            this.getCell(),
            "borderColorLeft",
            get(this.getCell(), "borderColorLeftBottom")
        );
    }

    getLeftCounter(): number | undefined {
        return get(this.getCell(), "leftCounter");
    }

    getRightCounter(): number | undefined {
        return get(this.getCell(), "rightCounter");
    }

    getLeftHeight(): string {
        return this.cell().leftBottom + "%";
    }

    getRightHeight(): string {
        return this.cell().rightBottom + "%";
    }

    showLeft(): boolean {
        return this.cell().leftBottom! > 0;
    }

    showRight(): boolean {
        return this.cell().rightBottom! > 0;
    }

    isShowLabel(): boolean {
        return this.showLabel;
    }

    isShowRung(): boolean {
        return this.showRung;
    }
}
