import { Component, ElementRef, inject, OnInit, signal, viewChild, WritableSignal } from "@angular/core";
import { NgClass } from "@angular/common";
import { CookieService } from "ngx-cookie-service";

import { NgInterceptorService } from "./ng.interceptor.service";
import { ILoggerStatus, NgInterceptorLoggerService } from "./ng.interceptor.logger.service";

@Component({
    selector: "app-ng-interceptor",
    templateUrl: "./ng.interceptor.html",
    imports: [NgClass],
    providers: [NgInterceptorService]
})
export class NgInterceptor implements OnInit {
    public readonly statusList: WritableSignal<ILoggerStatus[]> = signal([]);

    private readonly service = inject(NgInterceptorService);
    private readonly loggerService = inject(NgInterceptorLoggerService);
    private readonly cookieService = inject(CookieService);
    private readonly containerRef = viewChild("container", {
        read: ElementRef<HTMLDivElement>,
    });

    public ngOnInit(): void {
        this.loggerService.getLogs()
            .subscribe((status: ILoggerStatus | null) => {
                if (status) {
                    this.statusList.update((value: ILoggerStatus[]) => {
                        value.push(status);

                        return [...value];
                    });

                    this.scrollToBottom();
                }
            });
    }

    public get200(): void {
        this.service.get200()
            .subscribe();
    }

    public get401(): void {
        this.service.get401()
            .subscribe();
    }

    public get404(): void {
        this.service.get404()
            .subscribe();
    }

    public get500(): void {
        this.service.get500()
            .subscribe();
    }

    public get503(): void {
        this.service.get503()
            .subscribe();
    }

    public login(): void {
        const params = {
            username: "sophiab",
            password: "sophiabpass",
            expiresInMins: 1
        };

        this.service.login(params)
            .subscribe((response) => {
                this.cookieService.set("accessToken", response.accessToken);
                this.cookieService.set("refreshToken", response.refreshToken);
            });
    }

    public clear(): void {
        this.statusList.set([]);
    }

    public getCurrentUser(): void {
        this.service.getCurrentUser()
            .subscribe();
    }

    public isErrorResponse(statusCode: number): boolean {
        return [401, 404, 500, 503].includes(statusCode);
    }

    private scrollToBottom(): void {
        const el = this.containerRef()!.nativeElement;
        el.scrollTop = el.scrollHeight;
    }
}
