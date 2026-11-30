import { Routes } from "@angular/router";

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
                loadComponent: () => import("./setup/demo.ladder.game.setup").then((c) => c.DemoAppLadderGameSetup)
            }
        ]
    }
];