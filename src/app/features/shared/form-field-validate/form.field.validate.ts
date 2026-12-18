import { Component, input, InputSignal } from "@angular/core";
import { FieldState } from "@angular/forms/signals";

@Component({
    selector: "app-form-field-validate",
    templateUrl: "./form.field.validate.html",
    host: {
        "class": "mt-1.5 block"
    }
})
export class FormFieldValidate {
    public readonly field: InputSignal<FieldState<any>> = input.required<FieldState<any>>();
}