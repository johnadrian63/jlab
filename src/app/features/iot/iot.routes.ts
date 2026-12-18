import { Routes } from "@angular/router";

export const iotRoutes: Routes = [
    {
        path: "",
        redirectTo: "afk-tracker",
        pathMatch: "full",
    },
    {
        path: "afk-tracker",
        loadComponent: () => import("./afk-tracker/iot.afk.tracker").then((c) => c.IotAfkTracker),
    },
    {
        path: "leanometer",
        loadComponent: () => import("./leanometer/iot.leanometer").then((c) => c.IotLeanometer),
    },
];