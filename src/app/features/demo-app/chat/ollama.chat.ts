import { Component, inject, OnInit, signal, WritableSignal } from "@angular/core";
import { JsonPipe } from "@angular/common";
import { marked } from "marked";

import { PocSseService } from "../../poc/sse/poc.sse.service";

@Component({
    selector: "app-ollama-chat",
    templateUrl: "./ollama.chat.html",
    providers: [JsonPipe]
})
export class OllamaChat implements OnInit {

    public readonly thinking: WritableSignal<string> = signal("");
    public readonly content: WritableSignal<string> = signal("");

    private readonly service: PocSseService = inject(PocSseService);
    private readonly apiUrl: string = "http://localhost:3000/ollama/sse";

    public async ngOnInit(): Promise<void> {
        await this.service.connectWithFetch(this.apiUrl, (message) => {
            console.log(message.thinking);

            if (message.thinking) {
                this.thinking.update((text: string) => text + message.thinking);
            }

            if (message.content) {
                this.content.update((text: string) => text + message.content);
            }
        });
    }

    public mark(value: string): string {
        return <string>marked.parse(value);
    }
}
