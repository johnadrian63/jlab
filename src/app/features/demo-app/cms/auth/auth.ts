import { Component, inject, signal } from "@angular/core";
import { form, FormField, FormRoot } from "@angular/forms/signals";

import { ILogin } from "./auth.model";
import { AuthService } from "./auth.service";
import { lastValueFrom } from "rxjs";

@Component({
    selector: "app-auth",
    templateUrl: "./auth.html",
    imports: [FormRoot, FormField],
    providers: [
        AuthService
    ]
})
export class Auth {
    public readonly loginModel = signal<ILogin>({
        email: "",
        password: ""
    });

    public readonly loginForm = form(this.loginModel, {
        submission: {
            action: async (field) => {
                const param = field().value();
                await lastValueFrom(this.authService.login(param));
            }
        }
    });

    private readonly authService = inject(AuthService);
}
