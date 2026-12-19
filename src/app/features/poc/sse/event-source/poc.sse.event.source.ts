import { Component, inject, OnInit, signal, WritableSignal } from "@angular/core";
import { JsonPipe } from "@angular/common";

import { PocSseService } from "../poc.sse.service";

@Component({
    selector: "app-poc-sse-event-source",
    templateUrl: "./poc.sse.event.source.html",
    imports: [JsonPipe],
})
export class PocSseEventSource implements OnInit {
    private readonly sseService = inject(PocSseService);
    public readonly eventList: WritableSignal<MessageEvent[]> = signal([]);

    public ngOnInit(): void {
        const sseUrl = "https://api-sandbox-pearl.vercel.app/sse";

        this.sseService.connectWithEventSource(sseUrl)
            .subscribe((event) => {
                this.eventList.update((events: MessageEvent[]) => {
                    events.push(event);

                    return [...events];
                });
            });
    }
}
