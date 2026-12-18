import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";

import { AuthService } from "./auth.service";

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
    const apiUrls = ["auth/login", "auth/me"];
    const apiCall = apiUrls.find((path: string) => {
        return req.url.includes(path);
    });

    console.log(apiCall);
    if (!apiCall) {
        return next(req);
    }

    const authService = inject(AuthService);
    const accessToken = authService.getAccessToken();

    if (accessToken) {
        req = req.clone({
            headers: req.headers.append("Authorization", accessToken),
        });
    }

    return next(req);
}