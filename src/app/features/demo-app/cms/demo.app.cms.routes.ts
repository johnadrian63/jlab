import { Routes } from "@angular/router";

import { demoAppCmsUserRoutes } from "./user/demo.app.cms.user.routes";
import { demoAppCmsPostRoutes } from "./post/demo.app.cms.post.routes";
import { demoAppCmsQuoteRoutes } from "./quote/demo.app.cms.quote.routes";
import { demoAppCmsRecipeRoutes } from "./recipe/demo.app.cms.recipe.routes";

export const demoAppCmsRoutes: Routes = [
    {
        path: "",
        children: [
            {
                path: "",
                redirectTo: "users",
                pathMatch: "full"
            },
            {
                path: "users",
                children: [
                    ...demoAppCmsUserRoutes
                ]
            },
            {
                path: "products",
                children: [
                    {
                        path: "",
                        redirectTo: "list",
                        pathMatch: "full"
                    },
                    {
                        path: "list",
                        loadComponent: () => import("./product/demo.app.cms.product").then((c) => c.DemoAppCmsProduct)
                    }
                ]
            },
            {
                path: "posts",
                children: [
                    ...demoAppCmsPostRoutes
                ]
            },
            {
                path: "recipes",
                children: [
                    ...demoAppCmsRecipeRoutes
                ]
            },
            {
                path: "quotes",
                children: [
                    ...demoAppCmsQuoteRoutes
                ]
            },
            {
                path: "",
                outlet: "header",
                loadComponent: () => import("./layout/header/demo.app.cms.layout.header").then((c) => c.DemoAppCmsLayoutHeader)
            },
            {
                path: "",
                outlet: "sidebar",
                loadComponent: () => import("./layout/sidebar/demo.app.cms.layout.sidebar").then((c) => c.DemoAppCmsLayoutSidebar)
            },
            {
                path: "",
                outlet: "footer",
                loadComponent: () => import("./layout/footer/demo.app.cms.layout.footer").then((c) => c.DemoAppCmsFooter)
            },
            {
                path: "**",
                loadComponent: () => import("./404/error.404").then((c) => c.Error404)
            }
        ]
    }
];
