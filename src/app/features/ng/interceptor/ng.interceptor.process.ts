import { HttpErrorResponse, HttpEvent, HttpEventType, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { CookieService } from "ngx-cookie-service";
import { catchError, defer, flatMap, mergeMap, Observable, retry, retryWhen, tap, throwError, timer } from "rxjs";

import { NgInterceptorService } from "./ng.interceptor.service";
import { NgInterceptorLoggerService } from "./ng.interceptor.logger.service";

export function ngInterceptorProcess(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
    const cookieService = inject(CookieService);
    const service = inject(NgInterceptorService);
    const loggerService = inject(NgInterceptorLoggerService);
    const maxRetryCount = 5;

    return defer(() => {
        const accessToken = cookieService.get("accessToken");
        if (accessToken) {
            req = req.clone({
                setHeaders: {
                    Authorization: `Bearer ${accessToken}`
                },
            });
        }

        return next(req);
    }).pipe(
        tap((event) => {
            if (event.type === HttpEventType.Sent) {
                loggerService.log({
                    message: "request is sent.",
                    statusCode: 200,
                });
            }

            if (event.type === HttpEventType.Response) {
                loggerService.log({
                    message: "response received..",
                    statusCode: 200,
                });
            }
        }),
        retry({
            count: maxRetryCount,
            delay: (response: HttpErrorResponse, retryCount) => {
                if (response.status === 401 && (response.error.message === "Access Token is required" || response.error.message === "Token Expired!")) {
                    loggerService.log({
                        message: "refreshing token..",
                        statusCode: response.status
                    });

                    return timer(1500).pipe(
                        mergeMap(() => service.refreshToken())
                    );
                }

                if (response.status === 401 && retryCount < maxRetryCount) {
                    loggerService.log({
                        message: `retry ${retryCount}`,
                        statusCode: response.status
                    });

                    return timer(1000);
                }

                return throwError(() => response);
            }
        }),
        catchError((response: HttpErrorResponse) => {
            loggerService.log({
                message: response.error.message,
                statusCode: response.status,
            });

            return throwError(() => response);
        }),
    )
}