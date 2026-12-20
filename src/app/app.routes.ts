import { Routes } from "@angular/router";

import { ngRoutes } from "./features/ng/ng.routes";
import { pocRoutes } from "./features/poc/poc.routes";
import { iotRoutes } from "./features/iot/iot.routes";
import { flexRoutes } from "./features/flex/flex.routes";
import { gridRoutes } from "./features/grid/grid.routes";
import { themeRoutes } from "./features/theme/theme.routes";
import { buttonRoutes } from "./features/button/button.routes";
import { exampleRoutes } from "./features/example/example.routes";
import { materialRoutes } from "./features/material/material.routes";
import { demoAppCmsRoutes } from "./features/demo-app/cms/demo.app.cms.routes";
import { designPatternRoutes } from "./features/design-patterns/design.patterns.routes";
import { demoAppLadderGameRoutes } from "./features/demo-app/ladder-game/demo.ladder.game.routes";
import { demoAppCmsAuthRoutes } from "./features/demo-app/cms/auth/auth.routes";

export const routes: Routes = [
    {
        path: "",
        loadComponent: () => import("./layout/default/layout.default").then((c) => c.LayoutDefault),
        children: [
            {
                path: "",
                loadComponent: () => import("./features/landing/landing").then((c) => c.Landing),
            },
            {
                path: "flex",
                children: [
                    ...flexRoutes
                ]
            },
            {
                path: "grid",
                children: [
                    ...gridRoutes
                ]
            },
            {
                path: "theme",
                children: [
                    ...themeRoutes
                ]
            },
            {
                path: "button",
                children: [
                    ...buttonRoutes
                ]
            },
            {
                path: "material",
                children: [
                    ...materialRoutes
                ]
            },
            {
                path: "ng",
                children: [
                    ...ngRoutes
                ]
            },
            {
                path: "design-patterns",
                children: [
                    ...designPatternRoutes
                ]
            },
            {
                path: "poc",
                children: [
                    ...pocRoutes
                ]
            },
            {
                path: "demo",
                pathMatch: "full",
                redirectTo: "/demo/cms",
            },
            {
                path: "iot",
                children: [
                    ...iotRoutes
                ]
            },
            {
                path: "not-found",
                loadComponent: () => import("./features/error/404/error.404").then((c) => c.Error404)
            }
        ]
    },
    {
        path: "",
        loadComponent: () => import("./layout/blank/layout.blank").then((c) => c.LayoutBlank),
        children: [
            {
                path: "",
                pathMatch: "full",
                redirectTo: "/example",
            },
            {
                path: "example",
                children: [
                    ...exampleRoutes
                ]
            }
        ]

    },
    {
        path: "",
        loadComponent: () => import("./layout/blank/layout.blank").then((c) => c.LayoutBlank),
        children: [
            {
                path: "",
                pathMatch: "full",
                redirectTo: "/example",
            },
            {
                path: "example",
                children: [
                    ...exampleRoutes
                ]
            },
            {
                path: "ladder-game",
                children: [
                    ...demoAppLadderGameRoutes
                ]
            },
            {
                path: "demo",
                children: [
                    {
                        path: "cms/login",
                        children: [
                            ...demoAppCmsAuthRoutes
                        ]
                    },
                    {
                        path: "chat",
                        loadComponent: () => import("./features/demo-app/chat/ollama.chat").then((c) => c.OllamaChat)
                    },
                ]
            },
        ]
    },
    {
        path: "",
        loadComponent: () => import("./layout/with-sidebar/layout.with.sidebar").then((c) => c.LayoutWithSidebar),
        children: [
            {
                path: "",
                pathMatch: "full",
                redirectTo: "/demo",
            },
            {
                path: "demo",
                children: [
                    {
                        path: "cms",
                        children: [
                            ...demoAppCmsRoutes
                        ]
                    }
                ]
            },
        ]
    },
    {
        path: "**",
        redirectTo: "not-found"
    }
];
