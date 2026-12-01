import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { GameSetupService } from "../game-setup.service";
import { Leg } from "../../../shared/rung-generator/rung-util";
import { IdeogramPickerComponent } from "../../ideogram-picker/ideogram-picker.component";

@Component({
    selector: "app-game-setup-bet",
    templateUrl: "./game-setup-bet.component.html",
    imports: [FormsModule, IdeogramPickerComponent],
})
export class GameSetupBetComponent {
    constructor(private gameSetupService: GameSetupService) { }

    getList(): Leg[] {
        return this.gameSetupService.getLegs();
    }
}
