import { Component, inject, signal, WritableSignal } from "@angular/core";
import { form, FormField, FormRoot, required } from "@angular/forms/signals";
import { HttpErrorResponse } from "@angular/common/http";
import { NgClass } from "@angular/common";
import { Router } from "@angular/router";
import { lastValueFrom } from "rxjs";

import { ILogin } from "./auth.model";
import { LoginService } from "./login.service";
import { AuthService } from "./auth.service";
import { FormFieldValidatePipe } from "../../../shared/form-field-validate/form.field.validate.pipe";

@Component({
    selector: "app-auth",
    templateUrl: "./auth.html",
    imports: [NgClass, FormRoot, FormField, FormFieldValidatePipe],
    providers: [
        LoginService
    ]
})
export class Auth {
    public readonly loginModel = signal<ILogin>({
        username: "",
        password: "",
        expiresInMins: 30,
    });
    public readonly loginForm = form(this.loginModel,
        (schemaPath) => {
            required(schemaPath.username, {
                message: "Please enter your username."
            });

            required(schemaPath.password, {
                message: "Please enter your password."
            });
        },
        {
            submission: {
                action: async (field) => {
                    try {
                        this.error.set("");
                        this.isLoading.set(true);

                        const param = field().value();
                        const user = await lastValueFrom(this.loginService.login(param));

                        this.authService.setAccessToken(user.accessToken);
                        this.authService.setRefreshToken(user.refreshToken);

                        this.router.navigateByUrl("/demo/cms");
                    } catch (response: unknown) {
                        if (response instanceof HttpErrorResponse) {
                            this.error.set("Incorrect username or password.");
                        } else {
                            this.error.set("Unknown error.");
                        }
                    } finally {
                        this.isLoading.set(false);
                    }
                }
            }
        });

    private readonly isLoading: WritableSignal<boolean> = signal(false);
    private readonly error: WritableSignal<string | null> = signal(null);
    private readonly loginService = inject(LoginService);
    private readonly authService = inject(AuthService);
    private readonly router = inject(Router);
}
