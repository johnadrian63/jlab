import { Component, input, InputSignal } from "@angular/core";
import { FieldState } from "@angular/forms/signals";

@Component({
    selector: "app-signal-form-validation-display",
    templateUrl: "./signal.form.validation.display.html",
    host: {
        "class": "mt-1.5 block"
    }
})
export class SignalFormErrorDisplay {
    public readonly field: InputSignal<FieldState<any>> = input.required<FieldState<any>>();
}