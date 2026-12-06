import { Component, linkedSignal, model } from "@angular/core";
import { NgClass } from "@angular/common";

import { DataDisplayThumbnailComponent } from "../../../../shared/data-display/thumbnail";

@Component({
    selector: "app-demo-cms-product-gallery",
    templateUrl: "./demo.app.cms.product.gallery.html",
    imports: [NgClass, DataDisplayThumbnailComponent],
    host: {
        class: "block"
    },
})
export class DemoAppCmsProductGallery {
    public readonly images = model<string[]>([]);
    public readonly thumbnail = linkedSignal<string>(() => {
        return this.images()[0];
    });

    public setImage(image: string): void {
        this.thumbnail.set(image);
    }
}
