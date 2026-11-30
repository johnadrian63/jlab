import { DestroyRef, inject, Injectable, Resource, ResourceRef } from "@angular/core";

import { withPreviousValue } from "../util/withpreviousvalue";

@Injectable()
export abstract class DataCollatorService<T> {

    public get value(): T | undefined {
        return this.currentResource.hasValue() ? this.currentResource.value() : undefined;
    }

    private readonly destroyRef: DestroyRef = inject<DestroyRef>(DestroyRef);
    
    protected previousView?: Resource<T | undefined>;

    constructor() {
        this.destroyRef.onDestroy(() => {
            this.reset();
        });
    }

    protected abstract resource: ResourceRef<T | undefined>;

    public abstract reset(): void;

    public isLoading(): boolean {
        return this.resource.isLoading();
    }

    public reload(): void {
        this.resource.reload();
    }

    public error(): Error | undefined {
        return this.resource.error();
    }

    protected get currentResource(): Resource<T | undefined> {
        return (this.previousView ??= withPreviousValue(this.resource));
    }
}
