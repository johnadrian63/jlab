import { Component, inject, OnInit, signal, WritableSignal } from "@angular/core";
import { PocSseService } from "./poc.sse.service";
import { JsonPipe } from "@angular/common";

@Component({
    selector: "app-poc-sse",
    templateUrl: "./poc.sse.html",
    imports: [JsonPipe],
})
export class PocSse implements OnInit {
    private readonly sseService = inject(PocSseService);
    public readonly eventList: WritableSignal<MessageEvent[]> = signal([]);

    public ngOnInit(): void {
        const sseUrl = "https://api-sandbox-pearl.vercel.app/sse";
        this.sseService.connect(sseUrl)
            .subscribe((event) => {
                this.eventList.update((events: MessageEvent[]) => {
                    events.push(event);

                    return [...events];
                });
            });
    }
}
