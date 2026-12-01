import { Component } from "@angular/core";

import { GameSetupService } from "../game-setup.service";
import { Leg, RungContainer } from "../../../shared/rung-generator/rung-util";
import { RungGeneratorComponent } from "../../rung-generator/rung-generator.component";

@Component({
    selector: "app-game-setup-rung",
    templateUrl: "./game-setup-rung.component.html",
    styleUrls: ["./game-setup-rung.component.scss"],
    imports: [RungGeneratorComponent],
})
export class GameSetupRungComponent {
    constructor(private gameSetupService: GameSetupService) { }

    getLegs(): Leg[] | undefined {
        return this.gameSetupService.getLegs();
    }

    getRungs(): RungContainer[] | undefined {
        const DISPLAY_LIMIT = 10;

        return this.gameSetupService.limitRungs(
            this.gameSetupService.getGeneratedRungs(),
            DISPLAY_LIMIT
        );
    }

    hasRungs(): boolean {
        return this.gameSetupService.hasRungs();
    }

    isLegModified(): boolean {
        return this.gameSetupService.isLegModified();
    }
}
