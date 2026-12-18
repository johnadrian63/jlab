import { HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";

import { AuthService } from "./auth.service";

export function errorInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
    const authService = inject(AuthService);
    const accessToken = authService.getAccessToken();
    const newReq = req.clone({
        headers: req.headers.append("Authorization", accessToken),
    });

    return next(newReq);
}