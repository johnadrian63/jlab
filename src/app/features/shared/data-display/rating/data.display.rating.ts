import { Component, model } from "@angular/core";
import { NgClass } from "@angular/common";
import { faStar } from "@fortawesome/free-regular-svg-icons";
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faStar as faStarSolid, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";

import { DataDisplayText } from "../text";
import { generateRange } from "../../util/range.generator";
import { DataDisplayAbstract } from "../data.display.abstract";
import { IDataDisplayVisitor } from "../data.display.visitor.interface";

@Component({
    selector: "app-data-display-rating",
    templateUrl: "./data.display.rating.html",
    imports: [NgClass, FaIconComponent, DataDisplayText],
})
export class DataDisplayRating extends DataDisplayAbstract {

    public get maxRatings(): number[] {
        return generateRange(5);
    }

    public readonly rating = model.required<number>();
    public readonly showRatingCount = model<boolean>(true);
    public readonly fullStarIcon = faStarSolid;
    public readonly emptyStarIcon = faStar;
    public readonly halfStarIcon = faStarHalfStroke;

    public rounded(): number {
        return Math.round(this.rating());
    }

    public override accept<T>(visitor: IDataDisplayRating<T>): T {
        return visitor.visitRating(this);
    }
}

export interface IDataDisplayRating<T> extends IDataDisplayVisitor<T> {
    visitRating(component: DataDisplayRating): T;
}
