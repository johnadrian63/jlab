import { Injectable, linkedSignal, signal } from "@angular/core";

import { IUserForm } from "../viewer/poc.filter.state.viewer";
import { PocFilterStateBaseService } from "../poc.filter.state.base.service";

@Injectable()
export class PocFilterStateUsingStateService extends PocFilterStateBaseService {
    public readonly model = linkedSignal<IUserForm>(() => ({
        firstName: "",
        lastName: "",
        age: 0
    }));

    public update(value: IUserForm): void {
        this.model.set(value);
    }
}