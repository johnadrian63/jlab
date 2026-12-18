import { Routes } from "@angular/router";

import { signalFormRoutes } from "./signal-form/signal.form.routes";
import { signalResourceRoutes } from "./signal-resource/signal.resource.routes";
import { signalRoutes } from "./signal/signal.routes";

export const ngRoutes: Routes = [
    {
        path: "",
        loadComponent: () => import("./ng").then((c) => c.Ng),
        children: [
            {
                path: "",
                redirectTo: "signal-form",
                pathMatch: "full"
            },
            {
                path: "signal-form",
                loadComponent: () => import("./signal-form/signal.form").then((c) => c.SignalForm),
                children: [
                    ...signalFormRoutes
                ]
            },
            {
                path: "signal-resource",
                loadComponent: () => import("./signal-resource/ng.signal.resource").then((c) => c.NgSignalResource),
                children: [
                    ...signalResourceRoutes
                ]
            },
            {
                path: "signal",
                loadComponent: () => import("./signal/signal").then((c) => c.Signal),
                children: [
                    ...signalRoutes
                ]
            },
            {
                path: "vcr",
                loadComponent: () => import("./vcr/ng.vcr").then((c) => c.NgVcr),
            },
            {
                path: "interceptor",
                loadComponent: () => import("./interceptor/ng.interceptor").then((c) => c.NgInterceptor),
            },
        ]
    }
];
