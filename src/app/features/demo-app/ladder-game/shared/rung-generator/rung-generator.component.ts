import { has, size, get } from "lodash-es";
import { Component, Input, OnInit, OnChanges, SimpleChanges, EventEmitter, Output, inject } from "@angular/core";
import { takeUntil } from "rxjs/operators";
import { NgClass, NgStyle } from "@angular/common";
import { MatTooltipModule } from "@angular/material/tooltip";
import { NgbTooltipModule } from "@ng-bootstrap/ng-bootstrap";

import { Leg } from "./rung-util";
import { RungState } from "./rung-state";
import { RungContainer, MODE_ON } from "./rung-util";
import { RungGeneratorService } from "./rung-generator.service";
import { RungCellComponent } from "./rung-cell/rung-cell.component";
import { SubscriptionAbstract } from "../../core/subscription-abstract";
import { IdeogramDisplayComponent } from "../ideogram-picker/ideogram-display/ideogram-display.component";

@Component({
    selector: "app-rung-generator",
    templateUrl: "./rung-generator.component.html",
    styleUrl: "./rung-generator.component.css",
    imports: [
        NgStyle,
        NgClass,
        NgbTooltipModule,
        MatTooltipModule,
        RungCellComponent,
        IdeogramDisplayComponent
    ]
})
export class RungGeneratorComponent extends SubscriptionAbstract implements OnInit, OnChanges {
    @Input() legs: Leg[] = [];
    @Input() rungs!: RungContainer[];
    @Input() showRung: boolean = true;
    @Input() showLegColor: boolean = true;
    @Output() onCompleted: EventEmitter<undefined> = new EventEmitter<undefined>();

    private totalLegs!: number;
    private totalRungs!: number;
    private rungState!: RungState;

    private readonly rungGeneratorService: RungGeneratorService = inject(RungGeneratorService)

    ngOnInit() {
        this.initializeSubscribers();
    }

    ngOnChanges(changes: SimpleChanges) {
        if (
            has(changes, "rungs") &&
            changes.rungs.currentValue !== changes.rungs.previousValue
        ) {
            this.initialize();
        }
    }

    private initialize(): void {
        this.totalLegs = size(this.getLegs());
        this.totalRungs = this.getTotalRungs()!;
    }

    private onPlay(): void {
        this.start(0);
    }

    private start(counter: number): void {
        if (counter >= this.getTotalLegs()!) {
            this.onCompleted.emit(undefined);

            return;
        }

        this.rungState = new RungState(this.getRungs()!);

        const legs = this.getLegs();

        if (legs && !legs[counter]?.color) {
            legs[counter].color = this.getRandomColor();
        }

        this.rungState.setColor(legs![counter]?.color!);

        this.rungState.go(counter);

        this.rungState.onComplete(() => {
            this.legs[counter].finalBet = this.legs[this.rungState.getCurrentColumnIndex()!]?.bet;
            this.legs[counter].finalIdeogramId = this.legs[this.rungState.getCurrentColumnIndex()!]?.ideogramId;

            this.start(counter + 1);
        });
    }

    private getRandomColor(): string {
        const letters = "0123456789ABCDEF";

        let color = "#";

        for (var i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }

        if (
            [
                "000000",
                "333333",
                "bb05ef",
                "394f68",
                "10061e",
                "270307",
                "982ae",
                "56d14",
                "ac4fe",
                "6606f",
                "daceb",
                "c73d0",
                "6fe749",
                "29364e",
                "1d0d36",
                "5444c",
                "d3170",
                "95b4e",
                "9acf5",
                "262A3E",
                "39253A",
            ].includes(color)
        ) {
            console.log("generate new color");
            return this.getRandomColor();
        }

        return color;
    }

    private initializeSubscribers(): void {
        this.rungGeneratorService
            .getObservable(RungGeneratorService.EVENT_PLAY)
            .pipe(takeUntil(this.getDestroyInterceptor()))
            .subscribe(() => {
                this.onPlay();
            });
    }

    isOn(row: number): boolean {
        return row === MODE_ON;
    }

    getRungs(): RungContainer[] | undefined {
        return this.rungs;
    }

    getTotalRungs(): number | undefined {
        return this.totalRungs;
    }

    getLegs(): Leg[] | undefined {
        return this.legs;
    }

    getTotalLegs(): number | undefined {
        return this.totalLegs;
    }

    getLegData(index: number): Leg | undefined {
        const legs = this.getLegs();

        return legs && legs[index] !== undefined ? legs[index] : undefined;
    }

    shouldShowRung(): boolean {
        return this.showRung;
    }

    shouldShowLegColor(): boolean {
        return this.showLegColor;
    }

    getStyle(leg: Leg): object {
        let styleObject: { [klass: string]: any } = {};

        if (this.shouldShowLegColor()) {
            styleObject["color"] = get(leg, "color");
        }

        return styleObject;
    }
}
