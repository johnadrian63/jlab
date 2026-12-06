import { Component, computed, inject, model, ModelSignal } from "@angular/core";
import { RouterLink, RouterLinkActive, ActivatedRoute, Router } from "@angular/router";
import { NgClass, NgTemplateOutlet } from "@angular/common";
import { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { toSignal } from "@angular/core/rxjs-interop";

import { IDataDisplayVisitor } from "../data.display.visitor.interface";
import { DataDisplayAbstractComponent } from "../data.display.abstract.component";

@Component({
    selector: "app-data-display-link",
    templateUrl: "./data.display.link.component.html",
    imports: [
        RouterLink,
        RouterLinkActive,
        NgClass,
        NgTemplateOutlet,
        FaIconComponent
    ]
})
export class DataDisplayLinkComponent extends DataDisplayAbstractComponent {

    public get isExternal(): boolean {
        const path = this.url();

        return !!path && typeof path === "string" && /^https?:\/\//i.test(path);
    }

    public readonly text: ModelSignal<string> = model<string>("");
    public readonly url: ModelSignal<string> = model<string>("");
    public readonly iconRight: ModelSignal<IconDefinition | null> = model<IconDefinition | null>(null);
    public readonly iconLeft: ModelSignal<IconDefinition | null> = model<IconDefinition | null>(null);
    public readonly target = model<string>("_self");
    public readonly returnUrlEnabled: ModelSignal<boolean> = model<boolean>(false);
    public readonly activeClass: ModelSignal<string> = model<string>("underline");
    public readonly redirectUrl = computed(() => {
        return `${this.url()}${this.returnUrl()}`;
    });
    public readonly returnUrl = computed<string>(() => {
        return this.router.serializeUrl(
            this.router.createUrlTree([], { queryParams: this.queryParams() })
        );
    });
    public override classes: string = "hover:underline";
    public readonly activatedRoute: ActivatedRoute = inject<ActivatedRoute>(ActivatedRoute);

    private readonly router: Router = inject<Router>(Router);
    private readonly queryParams = toSignal(this.activatedRoute.queryParams);

    public override accept<T>(visitor: IDataDisplayVisitor<T>): T {
        return visitor.visitLink(this);
    }
}
