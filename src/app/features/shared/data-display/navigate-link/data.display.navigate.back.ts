import { Component, computed, inject, model, ModelSignal } from "@angular/core";
import { RouterLink, RouterLinkActive, ActivatedRoute, Params, Router } from "@angular/router";
import { NgClass, NgTemplateOutlet } from "@angular/common";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { toSignal } from "@angular/core/rxjs-interop";

import { IDataDisplayVisitor } from "../data.display.visitor.interface";
import { DataDisplayAbstractComponent } from "../data.display.abstract.component";

interface ReturnUrlParams {
    path: string;
    params: Params | undefined;
}

@Component({
    selector: "app-data-display-navigate-back",
    templateUrl: "./data.display.navigate.back.html",
    imports: [
        RouterLink,
        RouterLinkActive,
        NgClass,
        NgTemplateOutlet,
        FaIconComponent
    ]
})
export class DataDisplayNavigateBackComponent extends DataDisplayAbstractComponent {
    public readonly text: ModelSignal<string> = model.required<string>();
    public readonly defaultPath: ModelSignal<string> = model.required<string>();
    public readonly activeClass: ModelSignal<string> = model<string>("underline");
    public override classes: string = "hover:underline";
    public readonly iconRight: ModelSignal<IconDefinition | null> = model<IconDefinition | null>(null);
    public readonly iconLeft: ModelSignal<IconDefinition | null> = model<IconDefinition | null>(null);
    public readonly activatedRoute: ActivatedRoute = inject<ActivatedRoute>(ActivatedRoute);
    
    public readonly returnUrl = computed<ReturnUrlParams | undefined>(() => {
        const queryParams = this.queryParams();

        if (queryParams) {
            const returnUrl = this.router.parseUrl(queryParams["returnUrl"])

            if (Object.keys(returnUrl.root.children).length) {
                const url = "/" + returnUrl.root.children["primary"].segments.map((segment) => segment.path).join("/");

                return {
                    path: url,
                    params: returnUrl.queryParams
                };
            }
        }

        return {
            path: this.defaultPath(),
            params: undefined
        };
    });

    private readonly router: Router = inject<Router>(Router);
    private readonly queryParams = toSignal(this.activatedRoute.queryParams);

    public override accept<T>(visitor: IDataDisplayNavigateBackVisitor<T>): T {
        return visitor.visitNavigateBack(this);
    }
}

export interface IDataDisplayNavigateBackVisitor<T> extends IDataDisplayVisitor<T> {
    visitNavigateBack(component: DataDisplayNavigateBackComponent): T;
}
