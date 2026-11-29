import { Component, inject } from "@angular/core";
import { form, FormField, FormRoot, readonly } from "@angular/forms/signals";

import { PocFilterStateBaseService } from "../poc.filter.state.base.service";

export interface IUserForm {
    firstName: string;
    lastName: string;
    age: number;
}

@Component({
    selector: "app-poc-filter-state-viewer",
    templateUrl: "./poc.filter.state.viewer.html",
    imports: [FormRoot, FormField]
})
export class PocFilterStateViewer {
    private readonly stateService = inject(PocFilterStateBaseService);

    public readonly signalForm = form<IUserForm>(this.stateService.model, (path) => {
        readonly(path.firstName);
        readonly(path.lastName);
        readonly(path.age);
    });
}
