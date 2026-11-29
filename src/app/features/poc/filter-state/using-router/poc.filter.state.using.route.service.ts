import { inject, Injectable, linkedSignal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { toSignal } from "@angular/core/rxjs-interop";

import { IUserForm } from "../viewer/poc.filter.state.viewer";
import { PocFilterStateBaseService } from "../poc.filter.state.base.service";

@Injectable()
export class PocFilterStateRouteService extends PocFilterStateBaseService {

    private readonly activatedRoute = inject<ActivatedRoute>(ActivatedRoute);


    public readonly params = toSignal(this.activatedRoute.queryParamMap, {
        requireSync: true,
    });

    public readonly model = linkedSignal<IUserForm>(() => {
        const param = this.params();
        const age = param.get("age");

        return {
            firstName: param.get("firstName") ?? "",
            lastName: param.get("lastName") ?? "",
            age: age ? +age : 0,
        };
    });
}