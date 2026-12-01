import { Component, inject } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";

import { GameSetupComponent } from "./shared/game-setup/game-setup.component";

@Component({
    selector: "app-demo-ladder-game",
    templateUrl: "./demo.ladder.game.html",
    imports: [GameSetupComponent],
})
export class DemoLadderGame {
    public played: boolean = false;

    private readonly router = inject(Router);
    private readonly activatedRoute = inject(ActivatedRoute);

    public isPlayed(): boolean {
        return this.played;
    }

    public onSaved(): void {
        this.router.navigate(["play"], {
            relativeTo: this.activatedRoute.parent
        });
    }
}
