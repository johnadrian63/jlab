import { Routes } from "@angular/router";

export const demoAppCmsProductRoutes: Routes = [
    {
        path: "",
        children: [
            {
                path: "",
                redirectTo: "list",
                pathMatch: "full"
            },
            {
                path: "list-view",
                loadComponent: () => import("./table/demo.app.cms.product.table").then((c) => c.DemoAppCmsProductTable),
            },
            {
                path: "gallery-view",
                loadComponent: () => import("./list/demo.app.cms.product.list").then((c) => c.DemoAppCmsProductList),
            },
            {
                path: "view/:id",
                loadComponent: () => import("./view/demo.app.cms.product.view").then((c) => c.DemoAppCmsProductView),
            },
            {
                path: "categories",
                loadComponent: () => import("./category/demo.app.cms.product.category").then((c) => c.DemoAppCmsProductCategory),
            },
        ]
    }
];
