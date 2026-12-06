import { Component, computed, inject, Signal } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute, Data } from "@angular/router";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";

import { UserAdapter } from "../demo.app.cms.user.model.adapter";
import { DemoAppCmsUserViewPost } from "./post/demo.app.cms.user.view.post";
import { DataDisplayTextComponent } from "../../../../shared/data-display/text";
import { DataDisplayThumbnailComponent } from "../../../../shared/data-display/thumbnail";
import { DemoAppCmsUserDisplayRole } from "../display/role/demo.app.cms.user.display.role";
import { DataDisplayNavigateBackComponent } from "../../../../shared/data-display/navigate-link/data.display.navigate.back";

@Component({
    selector: "app-demo-app-cms-user-view",
    styleUrl: "./demo.app.cms.user.view.css",
    templateUrl: "./demo.app.cms.user.view.html",
    imports: [
        DataDisplayTextComponent,
        DemoAppCmsUserDisplayRole,
        DataDisplayThumbnailComponent,
        DemoAppCmsUserViewPost,
        DataDisplayNavigateBackComponent
    ],
})
export class DemoAppCmsUserView {
    public readonly user: Signal<UserAdapter> = computed(() => {
        const data = this.data();

        return new UserAdapter(data["user"]);
    });

    public readonly backIcon = faArrowLeftLong;

    private readonly route: ActivatedRoute = inject<ActivatedRoute>(ActivatedRoute);
    private readonly data: Signal<Data> = toSignal(this.route.data, { requireSync: true });
}
