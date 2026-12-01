import { Component, Input } from "@angular/core";
import { isUndefined } from "lodash-es";

import { Leg } from "../../rung-generator/rung-util";
import { GameSetupService } from "../game-setup.service";
import { FormsModule } from "@angular/forms";
import { IdeogramDisplayComponent } from "../../ideogram-picker/ideogram-display/ideogram-display.component";

@Component({
    selector: "app-game-setup-preview-details",
    templateUrl: "./game-setup-preview-details.component.html",
    styleUrls: ["./game-setup-preview-details.component.scss"],
    imports: [FormsModule, IdeogramDisplayComponent],
})
export class GameSetupPreviewDetailsComponent {
    @Input() accountId!: number;
    description: string = "";
    constructor(private gameSetupService: GameSetupService) { }

    getAccountId(): number | undefined {
        return this.accountId;
    }

    hasAccountId(): boolean {
        return !isUndefined(this.getAccountId());
    }

    onKeyUp(): void {
        this.gameSetupService.setDescription(this.description);
    }

    getList(): Leg[] {
        return this.gameSetupService.getLegs();
    }

    hasError(): boolean {
        return this.gameSetupService.hasError();
    }

    getDescription(): string {
        return this.gameSetupService.getDescription();
    }
}
