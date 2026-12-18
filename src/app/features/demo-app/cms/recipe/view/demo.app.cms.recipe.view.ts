import { Component, inject } from "@angular/core";
import { faArrowLeftLong } from "@fortawesome/free-solid-svg-icons";

import { IRecipeAdapter } from "../demo.app.cms.model.adapter";
import { DataDisplayLink } from "../../../../shared/data-display/link";
import { DataDisplayText } from "../../../../shared/data-display/text";
import { DemoAppCmsRecipeViewService } from "./demo.app.cms.recipe.view.service";
import { DataDisplayThumbnail } from "../../../../shared/data-display/thumbnail";
import { DemoAppCmsRecipeViewSkeleton } from "./skeleton/demo.app.cms.recipe.view.skeleton";
import { DataDisplayRating } from "../../../../shared/data-display/rating/data.display.rating";
import { DataDisplayNavigateBackComponent } from "../../../../shared/data-display/navigate-link/data.display.navigate.back";

@Component({
    selector: "app-demo-app-cms-recipe-view",
    templateUrl: "./demo.app.cms.recipe.view.html",
    providers: [DemoAppCmsRecipeViewService],
    imports: [
        DataDisplayLink,
        DataDisplayText,
        DataDisplayRating,
        DataDisplayThumbnail,
        DemoAppCmsRecipeViewSkeleton,
        DataDisplayNavigateBackComponent,
    ]
})
export class DemoAppCmsRecipeView {

    public get recipe(): IRecipeAdapter | undefined {
        return this.recipeViewService.value;
    }

    public get error(): Error | undefined {
        return this.recipeViewService.error();
    }

    public get isLoading(): boolean {
        return this.recipeViewService.isLoading();
    }

    public readonly backIcon = faArrowLeftLong;

    private readonly recipeViewService = inject<DemoAppCmsRecipeViewService>(DemoAppCmsRecipeViewService);
}
