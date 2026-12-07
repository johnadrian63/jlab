import { Routes } from "@angular/router";

export const aotRoutes: Routes = [
    {
        path: "",
        redirectTo: "afk-tracker",
        pathMatch: "full",
    },
    {
        path: "afk-tracker",
        loadComponent: () => import("./afk-tracker/aot.afk.tracker").then((c) => c.AotAfkTracker)
    }
];