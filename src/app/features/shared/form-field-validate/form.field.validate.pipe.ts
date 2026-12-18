import { ComponentRef, computed, DestroyRef, Directive, effect, inject, ViewContainerRef } from "@angular/core";
import { FormField } from "@angular/forms/signals";

import { FormFieldValidate } from "./form.field.validate";

@Directive({
    selector: "[formField][formFieldValidate]",
    host: {
        "[class.border-red-600]": "shouldDisplayError()",
    }
})
export class FormFieldValidatePipe {
    public readonly shouldDisplayError = computed(() => {
        return this.formField.state().invalid() && this.formField.state().touched();
    });

    private readonly formField = inject(FormField);
    private readonly vcr: ViewContainerRef = inject(ViewContainerRef);
    private readonly destroyRef = inject(DestroyRef);
    private component: ComponentRef<FormFieldValidate> | null = null;

    constructor() {
        effect(() => {
            if (this.shouldDisplayError()) {
                if (!this.component) {
                    this.component = this.vcr.createComponent(FormFieldValidate);
                }

                this.component.setInput("field", this.formField.state());
            } else {
                this.destroyComponent();
            }
        });

        this.destroyRef.onDestroy(() => {
            this.destroyComponent();
        });
    }

    private destroyComponent(): void {
        this.component?.destroy();
        this.component = null;
    }
}