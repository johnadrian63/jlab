import { HttpClient } from "@angular/common/http";
import { computed, inject, Service, Signal, signal, WritableSignal } from "@angular/core";
import { CookieService } from "ngx-cookie-service";
import { catchError, Observable, tap, throwError } from "rxjs";

import { IAuthUser } from "./auth.model";


@Service()
export class AuthService {
    public readonly currentUser: Signal<IAuthUser | null> = computed(() => this.auth());

    private readonly apiUrl: string = "https://dummyjson.com/auth";
    private readonly httpClient = inject(HttpClient);
    private readonly cookieService = inject(CookieService);
    private readonly accessTokenKey: string = "accessToken";
    private readonly refreshToken: string = "refreshToken";
    private readonly auth: WritableSignal<IAuthUser | null> = signal(null);

    public getCurrentUser(): Observable<IAuthUser> {
        return this.httpClient.get<IAuthUser>(`${this.apiUrl}/me`)
            .pipe(
                catchError((error) => {
                    this.cookieService.delete(this.accessTokenKey);

                    return throwError(() => error);
                }),
                tap((authUser) => {
                    this.auth.set(authUser);
                })
            );
    }

    public getAccessToken(): string {
        return this.cookieService.get(this.accessTokenKey);
    }

    public getRefreshToken(): string {
        return this.cookieService.get(this.refreshToken);
    }

    public setAccessToken(accessToken: string): void {
        this.cookieService.set(this.accessTokenKey, accessToken);
    }

    public setRefreshToken(refreshToken: string): void {
        this.cookieService.set(this.refreshToken, refreshToken);
    }
}
