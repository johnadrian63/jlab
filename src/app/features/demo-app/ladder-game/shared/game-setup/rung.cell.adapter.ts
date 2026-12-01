import { signal } from "@angular/core";
import { IRungCell, IRungContainer } from "../rung-generator/rung-util";

export class RungCellAdapter implements IRungCell {

    public get left(): number {
        return this.leftSignal();
    }

    public get right(): number {
        return this.rightSignal();
    }

    public get leftBottom(): number {
        return this.leftBottomSignal();
    }

    public get rightBottom(): number {
        return this.rightBottomSignal();
    }

    public get borderColorLeft(): string | undefined {
        return this.borderColorLeftSignal();
    }

    public get borderColorRight(): string | undefined {
        return this.borderColorRightSignal();
    }

    public get borderColorRightBottom(): string | undefined {
        return this.borderColorRightBottomSignal();
    }

    public get borderColorLeftBottom(): string | undefined {
        return this.borderColorLeftBottomSignal();
    }

    public get leftCounter(): number {
        return this.leftCounterSignal();
    }

    public get rightCounter(): number {
        return this.rightCounterSignal();
    }

    public get leftBottomCounter(): number {
        return this.leftBottomCounterSignal();
    }

    public get rightBottomCounter(): number {
        return this.rightBottomCounterSignal();
    }

    public get disabled(): boolean {
        return this.disabledSignal();
    }

    public set left(value: number) {
        this.leftSignal.set(value);
    }

    public set right(value: number) {
        this.rightSignal.set(value);
    }

    public set leftBottom(value: number) {
        this.leftBottomSignal.set(value);
    }

    public set rightBottom(value: number) {
        this.rightBottomSignal.set(value);
    }

    public set borderColorLeft(value: string | undefined) {
        this.borderColorLeftSignal.set(value);
    }

    public set borderColorRight(value: string | undefined) {
        this.borderColorRightSignal.set(value);
    }

    public set borderColorRightBottom(value: string | undefined) {
        this.borderColorRightBottomSignal.set(value);
    }

    public set borderColorLeftBottom(value: string | undefined) {
        this.borderColorLeftBottomSignal.set(value);
    }

    public set leftCounter(value: number) {
        this.leftCounterSignal.set(value);
    }

    public set rightCounter(value: number) {
        this.rightCounterSignal.set(value);
    }

    public set leftBottomCounter(value: number) {
        this.leftBottomCounterSignal.set(value);
    }

    public set rightBottomCounter(value: number) {
        this.rightBottomCounterSignal.set(value);
    }

    public set disabled(value: boolean) {
        this.disabledSignal.set(value);
    }

    public mode: number;
    public column: number;
    public row: number;

    private readonly disabledSignal = signal<boolean>(false);

    private readonly leftSignal = signal<number>(0);
    private readonly rightSignal = signal<number>(0);
    private readonly leftBottomSignal = signal<number>(0);
    private readonly rightBottomSignal = signal<number>(0);

    private readonly borderColorLeftSignal = signal<string | undefined>(undefined);
    private readonly borderColorRightSignal = signal<string | undefined>(undefined);
    private readonly borderColorRightBottomSignal = signal<string | undefined>(undefined);
    private readonly borderColorLeftBottomSignal = signal<string | undefined>(undefined);

    private readonly leftCounterSignal = signal<number>(0);
    private readonly rightCounterSignal = signal<number>(0);
    private readonly leftBottomCounterSignal = signal<number>(0);
    private readonly rightBottomCounterSignal = signal<number>(0);

    constructor(cell: IRungCell) {
        this.mode = cell.mode!;
        this.column = cell.column!;
        this.row = cell.row!;

        this.disabledSignal.set(cell.disabled!);

        this.leftSignal.set(cell.left!);
        this.rightSignal.set(cell.right!);
        this.leftBottomSignal.set(cell.leftBottom!);
        this.rightBottomSignal.set(cell.rightBottom!);

        this.borderColorLeftSignal.set(cell.borderColorLeft!);
        this.borderColorRightSignal.set(cell.borderColorRight!);

        this.borderColorRightBottomSignal.set(cell.borderColorRightBottom!);
        this.borderColorLeftBottomSignal.set(cell.borderColorLeftBottom!);

        this.leftCounterSignal.set(cell.leftCounter!);
        this.rightCounterSignal.set(cell.rightCounter!);

        this.leftBottomCounterSignal.set(cell.leftBottomCounter!);
        this.rightBottomCounterSignal.set(cell.rightBottomCounter!);
    }
}

export class RungContainerAdapter implements IRungContainer {

    public get disabled(): boolean {
        return this.disabledSignal();
    }

    public get list(): RungCellAdapter[] {
        return this.listSignal();
    }

    public set disabled(value: boolean) {
        this.disabledSignal.set(value);
    }

    private readonly disabledSignal = signal<boolean>(false);
    private readonly listSignal = signal<RungCellAdapter[]>([]);

    constructor(container: IRungContainer) {
        this.disabledSignal.set(container.disabled!);

        this.listSignal.set(
            container.list!.map((cell: IRungCell) => new RungCellAdapter(cell))
        );
    }
}