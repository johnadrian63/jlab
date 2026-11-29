import { Component, inject } from "@angular/core";
import { Router } from "@angular/router";

import { PocFilterStateViewer } from "../viewer/poc.filter.state.viewer";
import { PocFilterStateBaseService } from "../poc.filter.state.base.service";
import { PocFilterStateRouteService } from "./poc.filter.state.using.route.service";

@Component({
    selector: "app-poc-filter-state-using-router",
    templateUrl: "./poc.filter.state.using.router.html",
    imports: [PocFilterStateViewer],
    providers: [
        PocFilterStateRouteService,
        {
            provide: PocFilterStateBaseService,
            useExisting: PocFilterStateRouteService
        }
    ]
})
export class PocFilterStateUsingRouter {
    private readonly router = inject<Router>(Router);

    public update(): void {
        this.router.navigate([], {
            queryParams: {
                firstName: "Mark",
                lastName: "Doe",
                age: 23
            }
        });
    }

    public clear(): void {
        this.router.navigate([]);
    }
}
