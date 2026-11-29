import { Component, inject } from "@angular/core";

import { PocFilterStateViewer } from "../viewer/poc.filter.state.viewer";
import { PocFilterStateBaseService } from "../poc.filter.state.base.service";
import { PocFilterStateUsingStateService } from "./poc.filter.state.using.state.service";

@Component({
    selector: "app-poc-filter-state-using-state",
    templateUrl: "./poc.filter.state.using.state.html",
    imports: [PocFilterStateViewer],
    providers: [
        PocFilterStateUsingStateService,
        {
            provide: PocFilterStateBaseService,
            useExisting: PocFilterStateUsingStateService
        }
    ]
})
export class PocFilterStateUsingState {
    private readonly stateService = inject<PocFilterStateUsingStateService>(PocFilterStateUsingStateService);

    public update(): void {
        this.stateService.update({
            firstName: "Mark",
            lastName: "Doe",
            age: 23
        });
    }

    public clear(): void {
        this.stateService.update({
            firstName: "",
            lastName: "",
            age: 0
        });
    }
}
