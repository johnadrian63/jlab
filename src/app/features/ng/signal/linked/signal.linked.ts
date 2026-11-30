import { Component, linkedSignal, signal } from "@angular/core";

@Component({
    selector: "app-signal-linked",
    templateUrl: "./signal.linked.html",
})
export class SignalLinked {
    public readonly base = signal<number>(0);
    public readonly linked = linkedSignal(() => this.base());

    public update(): void {
        this.base.update((val: number) => val + 1);
    }
}
