import { Component, signal } from "@angular/core";
import { DataDisplayThumbnailComponent } from "../../shared/data-display/thumbnail";

interface IImageItem {
    src: string;
}

@Component({
    selector: "app-iot-afk-tracker",
    templateUrl: "./iot.afk.tracker.html",
    imports: [DataDisplayThumbnailComponent],
})
export class IotAfkTracker {
    private readonly cdnUrl: string = "https://d16bmbbfeesdag.cloudfront.net";

    public getImageUrl(fileName: string): string {
        return `${this.cdnUrl}/${fileName}`;
    }
}
