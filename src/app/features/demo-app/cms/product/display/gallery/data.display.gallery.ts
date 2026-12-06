import { Component, inject, model, ModelSignal, TemplateRef, viewChild } from "@angular/core";
import { MatDialog, MatDialogContent, MatDialogActions, MatDialogTitle, MatDialogClose } from "@angular/material/dialog";
import { MatButtonModule } from "@angular/material/button";

import { DemoAppCmsProductGallery } from "../../gallery/demo.app.cms.product.gallery";
import { DataDisplayThumbnailComponent } from "../../../../../shared/data-display/thumbnail";
import { IDataDisplayVisitor } from "../../../../../shared/data-display/data.display.visitor.interface";
import { DataDisplayAbstractComponent } from "../../../../../shared/data-display/data.display.abstract.component";

@Component({
    selector: "app-data-display-gallery",
    templateUrl: "./data.display.gallery.html",
    imports: [
        MatDialogContent,
        MatDialogActions,
        MatDialogClose,
        MatDialogTitle,
        MatButtonModule,
        DemoAppCmsProductGallery,
        DataDisplayThumbnailComponent
    ],
})
export class DataDisplayGalleryComponent extends DataDisplayAbstractComponent {
    public readonly title: ModelSignal<string> = model<string>("");
    public readonly thumbnail: ModelSignal<string> = model<string>("");
    public readonly images: ModelSignal<string[]> = model<string[]>([]);

    private readonly dialog: MatDialog = inject(MatDialog);
    private readonly template = viewChild<TemplateRef<any>>("galleryTmpl");

    public open(): void {
        this.dialog.open(this.template()!);
    }

    public override accept<T>(visitor: IDataDisplayGallery<T>): T {
        return visitor.visitGallery(this);
    }
}

export interface IDataDisplayGallery<T> extends IDataDisplayVisitor<T> {
    visitGallery(component: DataDisplayGalleryComponent): T;
}
