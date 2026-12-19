import { Component, inject, OnInit, signal, WritableSignal } from "@angular/core";
import { JsonPipe } from "@angular/common";

import { PocSseService } from "../poc.sse.service";

@Component({
    selector: "app-poc-sse-fetch",
    templateUrl: "./poc.sse.fetch.html",
    imports: [JsonPipe],
})
export class PocSseFetch implements OnInit {
    private readonly sseService = inject(PocSseService);
    public readonly eventList: WritableSignal<MessageEvent[]> = signal([]);

    public async ngOnInit(): Promise<void> {
        const sseUrl = "https://api-sandbox-pearl.vercel.app/sse";

        await this.sseService.connectWithFetch(sseUrl, (message) => {
            this.eventList.update((events: MessageEvent[]) => {
                events.push(message);

                return [...events];
            });
        });
    }
}
