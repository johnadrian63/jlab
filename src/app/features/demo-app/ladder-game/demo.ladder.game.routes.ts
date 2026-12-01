import { Routes } from "@angular/router";

import { DemoLadderGame } from "./demo.ladder.game";
import { DemoLadderGamePlay } from "./play/demo.ladder.game.play";
import { GameSetupService } from "./shared/game-setup/game-setup.service";
import { GameSetupStateService } from "./shared/game-setup/game-setup-state.service";

export const demoAppLadderGameRoutes: Routes = [
    {
        path: "",
        children: [
            {
                path: "",
                redirectTo: "setup",
                pathMatch: "full"
            },
            {
                path: "setup",
                component: DemoLadderGame
            },
            {
                path: "play",
                component: DemoLadderGamePlay
            }
        ],
        providers: [
            GameSetupService,
            GameSetupStateService
        ]
    }
];