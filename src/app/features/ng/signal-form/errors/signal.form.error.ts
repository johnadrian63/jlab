import { Component, signal } from "@angular/core";
import { form, FormField, FormRoot, required } from "@angular/forms/signals";
import { IRegister } from "./signal.form.error.model";

@Component({
    selector: "app-signal-form-error",
    templateUrl: "./signal.form.error.html",
    imports: [FormRoot, FormField]
})
export class SignalFormError {
    public readonly formModel = signal<IRegister>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        age: 0,
        birthday: "",
        gender: "",
        country: "",
        accountType: "",
        interest: [],
        notifications: []
    });

    public readonly form = form(this.formModel,
        (path) => {
            required(path.firstName);
        },
        {
            submission: {
                action: async (): Promise<void> => {
                    alert(123123);
                }
            }
        });
}