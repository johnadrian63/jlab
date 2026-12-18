import { Component, inject } from "@angular/core";

import { CDN_URL_TOKEN } from "../../../../token";
import { DataDisplayThumbnail } from "../../shared/data-display/thumbnail";

@Component({
    selector: "app-iot-leanometer",
    templateUrl: "./iot.leanometer.html",
    imports: [DataDisplayThumbnail]
})
export class IotLeanometer {
    private readonly cdnUrl = inject(CDN_URL_TOKEN);

    public getImageUrl(fileName: string): string {
        return `${this.cdnUrl}/leanometer/${fileName}`;
    }
}