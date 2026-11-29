import { Component } from "@angular/core";

import { PocFilterStateUsingState } from "./using-state/poc.filter.state.using.state";
import { PocFilterStateUsingRouter } from "./using-router/poc.filter.state.using.router";

@Component({
    selector: "app-poc-filter-state",
    templateUrl: "./poc.filter.state.html",
    imports: [PocFilterStateUsingState, PocFilterStateUsingRouter]
})
export class PocFilterState { }
