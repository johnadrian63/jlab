import { Routes } from "@angular/router";

export const signalRoutes: Routes = [
    {
        path: "",
        redirectTo: "linked",
        pathMatch: "full"
    },
    {
        path: "linked",
        loadComponent: () => import("./linked/signal.linked").then((c) => c.SignalLinked),
    },
    {
        path: "linked-update",
        loadComponent: () => import("./linked-update/signal.linked.update").then((c) => c.SignalLinkedUpdate),
    },
    {
        path: "linked-computation",
        loadComponent: () => import("./linked-computation/signal.linked.computation").then((c) => c.SignalLinkedComputation),
    },
];
