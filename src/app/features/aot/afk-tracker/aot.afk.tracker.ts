import { Component, signal } from "@angular/core";

interface IImageItem {
    src: string;
}

@Component({
    selector: "app-aot-afk-tracker",
    templateUrl: "./aot.afk.tracker.html",
})
export class AotAfkTracker {
    public readonly images = signal<IImageItem[]>([
        {
            src: "/images/aot/afk-tracker/afk1.jpg"
        },
        {
            src: "/images/aot/afk-tracker/afk2.jpg"
        },
        {
            src: "/images/aot/afk-tracker/afk3.jpg"
        },
        {
            src: "/images/aot/afk-tracker/afk4.jpg"
        },
        {
            src: "/images/aot/afk-tracker/afk5.jpg"
        },
        {
            src: "/images/aot/afk-tracker/afk6.jpg"
        },
        {
            src: "/images/aot/afk-tracker/afk10.avif"
        },
    ])

}
