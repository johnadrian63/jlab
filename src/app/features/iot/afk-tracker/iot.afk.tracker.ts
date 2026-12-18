import { Component, inject } from "@angular/core";

import { CDN_URL_TOKEN } from "../../../../token";
import { DataDisplayThumbnail } from "../../shared/data-display/thumbnail";

interface IImageItem {
    src: string;
}

@Component({
    selector: "app-iot-afk-tracker",
    templateUrl: "./iot.afk.tracker.html",
    imports: [DataDisplayThumbnail],
})
export class IotAfkTracker {
    private readonly cdnUrl = inject(CDN_URL_TOKEN);

    public getImageUrl(fileName: string): string {
        return `${this.cdnUrl}/${fileName}`;
    }
}
