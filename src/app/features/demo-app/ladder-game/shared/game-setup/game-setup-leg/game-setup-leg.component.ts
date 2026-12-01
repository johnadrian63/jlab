import { Component, ElementRef, ViewChild, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ColorPickerDirective } from 'ngx-color-picker';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";

import { GameSetupService } from "../game-setup.service";
import { Leg } from "../../../shared/rung-generator/rung-util";

@Component({
    selector: "app-game-setup-leg",
    templateUrl: "./game-setup-leg.component.html",
    imports: [FormsModule, FaIconComponent, ColorPickerDirective],
})
export class GameSetupLegComponent implements OnInit {
    @ViewChild("currentNameInput", { static: true }) public currentNameInput!: ElementRef;
    public readonly removeIcon = faMinus;
    public readonly addIcon = faPlus;

    private currentColor: string = "";
    private currentName: string = "";

    constructor(private gameSetupService: GameSetupService) {
        this.gameSetupService.setDebugMode(false);
    }

    ngOnInit() {
        this.initializeDefaultLegs();
    }

    private initializeDefaultLegs(): void {
        if (this.gameSetupService.hasLegs()) {
            return;
        }

        this.addLeg();
        this.addLeg();
    }

    private reset(): void {
        this.currentName = "";
        this.currentColor = "";

        if (!this.currentNameInput) {
            return;
        }

        this.currentNameInput.nativeElement.focus();
    }

    getList(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    getTotalLegs(): number {
        return this.gameSetupService.getTotalLegs();
    }

    addLeg(): void {
        this.gameSetupService
            .addLeg({
                name: this.getCurrentName(),
                color: this.getCurrentColor(),
            }).subscribe(
                () => {
                    this.reset();
                },
                (error) => {
                    console.error("ERROR", error);
                }
            );
    }

    removeLeg(leg: Leg): void {
        this.gameSetupService.removeLeg(leg).subscribe();
    }

    getCurrentColor(): string {
        return this.currentColor;
    }

    getCurrentName(): string {
        return this.currentName;
    }

    getAttributeName(namespace: string, name: string): string {
        return namespace + "-" + name;
    }

    isDebugMode(): boolean {
        return this.gameSetupService.isDebugMode();
    }

    getDataToString(): string {
        return this.gameSetupService.getDataToString();
    }
}
