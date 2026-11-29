import { Injectable, WritableSignal } from "@angular/core";

import { IUserForm } from "./viewer/poc.filter.state.viewer";

@Injectable()
export abstract class PocFilterStateBaseService {
    public abstract model: WritableSignal<IUserForm>;
}