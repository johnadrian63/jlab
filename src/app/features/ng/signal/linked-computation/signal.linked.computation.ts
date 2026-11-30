import { Component, linkedSignal, signal } from "@angular/core";

interface IComment {
    id: number;
    comment: string;
}

@Component({
    selector: "app-signal-linked-computation",
    templateUrl: "./signal.linked.computation.html"
})
export class SignalLinkedComputation {
    public readonly comments = signal<IComment[]>([]);

    public readonly linked = linkedSignal<IComment[], IComment[]>({
        source: () => this.comments(),
        computation: (newOptions, previous) => {
            const previousValues = previous?.value ?? [];
            console.log("newOptions", newOptions, previous?.value);

            return [...previousValues, ...newOptions];
        }
    });

    private _comments: IComment[] = [
        {
            id: 1,
            comment: "Comment 1"
        },
        {
            id: 2,
            comment: "Comment 2"
        },
        {
            id: 3,
            comment: "Comment 3"
        },
        {
            id: 4,
            comment: "Comment 4"
        },
        {
            id: 5,
            comment: "Comment 5"
        },
        {
            id: 6,
            comment: "Comment 6"
        },
        {
            id: 7,
            comment: "Comment 7"
        },
        {
            id: 7,
            comment: "Comment 8"
        },
    ];

    public counter = signal<number>(0);

    public update(): void {
        if (this.counter() < this._comments.length) {
            this.comments.set([this._comments[this.counter()], this._comments[this.counter() + 1]]);

            this.counter.update((counter) => counter + 2);
        }
    }

    public reset(): void {
        this.counter.set(0);
        this.update();
    }
}
