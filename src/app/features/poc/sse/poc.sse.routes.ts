import { Route } from "@angular/router";

export const pocSseRoutes: Route[] = [
    {
        path: "",
        redirectTo: "/event-source",
        pathMatch: "full"
    },
    {
        path: "event-source",
        loadComponent: () => import("./event-source/poc.sse.event.source").then((c) => c.PocSseEventSource),
    },
    {
        path: "fetch",
        loadComponent: () => import("./fetch/poc.sse.fetch").then((c) => c.PocSseFetch),
    },
];