import { Component, linkedSignal, signal } from "@angular/core";

@Component({
    selector: "app-signal-linked-update",
    templateUrl: "./signal.linked.update.html",
})
export class SignalLinkedUpdate {
    public readonly base = signal<string[]>(["Dog", "Cat", "Rhino"]);
    public readonly linked = linkedSignal(() => this.base()[0]);

    public update(): void {
        this.base.update((value: string[]) => {
            value.unshift("Shark");

            return [...value];
        });
    }

    public updateLinked(): void {
        this.linked.set("Giraffe");
    }
}
