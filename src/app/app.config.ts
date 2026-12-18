import { ApplicationConfig, provideBrowserGlobalErrorListeners } from "@angular/core";
import { provideRouter, withInMemoryScrolling } from "@angular/router";
import { provideHttpClient, withInterceptors } from "@angular/common/http";

import { routes } from "./app.routes";
import { CDN_URL, CDN_URL_TOKEN } from "../token";
import { AuthService } from "./features/demo-app/cms/auth/auth.service";
import { authInterceptor } from "./features/demo-app/cms/auth/auth.interceptor";
import { ngInterceptorProcess } from "./features/ng/interceptor/ng.interceptor.process";

export const appConfig: ApplicationConfig = {
    providers: [
        AuthService,
        provideBrowserGlobalErrorListeners(),
        provideHttpClient(
            withInterceptors([
                // authInterceptor,
                ngInterceptorProcess,
            ])),
        provideRouter(
            routes,
            withInMemoryScrolling({
                scrollPositionRestoration: "top"
            })
        ),
        {
            provide: CDN_URL_TOKEN,
            useValue: CDN_URL
        }
    ]
};
