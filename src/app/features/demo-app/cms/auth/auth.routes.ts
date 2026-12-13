import { Routes } from "@angular/router";

export const demoAppCmsAuthRoutes: Routes = [
    {
        path: "",
        loadComponent: () => import("./auth").then((c) => c.Auth),
    }
];
