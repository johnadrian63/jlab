import { isUndefined } from "lodash-es";
import { Component, ViewChild, OnInit, OnDestroy, Input, Output, EventEmitter } from "@angular/core";
import { NgClass } from "@angular/common";
import { NgbPopover } from "@ng-bootstrap/ng-bootstrap";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faDice, faCircleArrowRight, faCircleArrowLeft } from "@fortawesome/free-solid-svg-icons";

import { Rung } from "../../model/types/rung";
import { GameSetupService } from "./game-setup.service";
import { GameSetupStateService } from "./game-setup-state.service";
import { GameSetupLegComponent } from "./game-setup-leg/game-setup-leg.component";
import { GameSetupBetComponent } from "./game-setup-bet/game-setup-bet.component";
import { GameSetupRungComponent } from "./game-setup-rung/game-setup-rung.component";
import { GameSetupDebugComponent } from "./game-setup-debug/game-setup-debug.component";
import { GameSetupPreviewDetailsComponent } from "./game-setup-preview-details/game-setup-preview-details.component";

@Component({
    selector: "app-game-setup",
    templateUrl: "./game-setup.component.html",
    styleUrls: ["./game-setup.component.scss"],
    imports: [
        NgClass,
        NgbPopover,
        FaIconComponent,
        GameSetupDebugComponent,
        GameSetupLegComponent,
        GameSetupBetComponent,
        GameSetupRungComponent,
        GameSetupPreviewDetailsComponent,
    ],
})
export class GameSetupComponent implements OnInit, OnDestroy {
    @ViewChild("proceedConfirmPopover", { static: false })
    proceedConfirmPopover!: NgbPopover;

    @ViewChild("saveConfirmPopover", { static: false })
    saveConfirmPopover!: NgbPopover;
    @Input() accountId!: number;
    @Input() hashKey!: string;
    @Output() onSaved: EventEmitter<Rung> = new EventEmitter<Rung>();

    public readonly randomizeIcon = faDice;
    public readonly nextIcon = faCircleArrowRight;
    public readonly backIcon = faCircleArrowLeft;

    constructor(
        private gameSetupStateService: GameSetupStateService,
        private gameSetupService: GameSetupService
    ) { }

    ngOnInit() {
        this.gameSetupService.setDebugMode(false);
    }

    ngOnDestroy() {
        this.gameSetupStateService.gotoFirstStep();
        this.gameSetupService.setDescription(undefined);
        this.gameSetupService.setError(undefined);
    }

    getTotalLegs(): number {
        return this.gameSetupService.getTotalLegs();
    }

    isStepLeg(): boolean {
        return this.gameSetupStateService.isStepLeg();
    }

    isStepBet(): boolean {
        return this.gameSetupStateService.isStepBet();
    }

    isStepGenerateRungs(): boolean {
        return this.gameSetupStateService.isStepGenerateRungs();
    }

    isStepPreviewDetails(): boolean {
        return this.gameSetupStateService.isStepPreviewDetails();
    }

    isValidLegs(): boolean {
        return this.gameSetupService.isValidLegs();
    }

    isValidBets(): boolean {
        return this.gameSetupService.isValidBets();
    }

    hasError(): boolean {
        return !this.isValidLegs() || !this.isValidBets();
    }

    goNext(): void {
        const currentStep = this.gameSetupStateService.getCurrentStep();
        if (
            this.isStepGenerateRungs() &&
            (!this.gameSetupService.hasRungs() ||
                this.gameSetupService.isLegModified())
        ) {
            this.proceedConfirmPopover.open();
            return;
        }

        if (currentStep >= GameSetupStateService.STEP_PREVIEW_DETAILS) {
            return;
        }
        this.gameSetupStateService.goNextStep(currentStep + 1);
    }

    goBack(): void {
        const currentStep = this.gameSetupStateService.getCurrentStep();
        if (currentStep <= GameSetupStateService.STEP_LEG) {
            return;
        }
        this.gameSetupStateService.goNextStep(currentStep - 1);
    }

    getCurrentStep(): number {
        return this.gameSetupStateService.getCurrentStep();
    }

    isLegModified(): boolean {
        return this.gameSetupService.isLegModified();
    }

    randomize(): void {
        this.gameSetupService.draw();
        this.gameSetupService.randomizeLegs();
    }

    isDebugMode(): boolean {
        return this.gameSetupService.isDebugMode();
    }

    getAccountId(): number {
        return this.accountId;
    }

    hasAccountId(): boolean {
        return !isUndefined(this.getAccountId());
    }

    getHashKey(): string {
        return this.hashKey;
    }

    hasHashKey(): boolean {
        return !isUndefined(this.hashKey);
    }

    closeSavePopover(): void {
        const popover = this.saveConfirmPopover;
        if (!popover) {
            return;
        }
        popover.close();
    }

    openSavePopover(): void {
        const popover = this.saveConfirmPopover;

        if (!popover) {
            return;
        }

        popover.open();
    }

    hasDescription(): boolean {
        return this.gameSetupService.hasDescription();
    }

    save(): void {
        this.closeSavePopover();

        if (!this.hasAccountId()) {
            this.onSaved.emit(undefined);

            return;
        }

        if (!this.hasDescription()) {
            this.openSavePopover();

            return;
        }

        this.onSaved.emit(undefined);
    }

    isLoading(): boolean {
        return this.gameSetupStateService.isLoading();
    }
}
