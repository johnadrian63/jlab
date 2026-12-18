import { HttpClient } from "@angular/common/http";
import { inject, Service } from "@angular/core";
import { CookieService } from "ngx-cookie-service";
import { map, Observable } from "rxjs";

@Service()
export class NgInterceptorService {
    private readonly apiUrl = "https://dummyjson.com";
    private readonly mockUrl = `${this.apiUrl}/http}`;
    private readonly httpClient = inject(HttpClient);
    private readonly cookieService = inject(CookieService);

    public get200(): Observable<any> {
        return this.httpClient.get(`${this.mockUrl}/200`);
    }

    public get401(): Observable<any> {
        return this.httpClient.get(`${this.mockUrl}/401`);
    }

    public get404(): Observable<any> {
        return this.httpClient.get(`${this.mockUrl}/404`);
    }

    public get500(): Observable<any> {
        return this.httpClient.get(`${this.mockUrl}/500`);
    }

    public get503(): Observable<any> {
        return this.httpClient.get(`${this.mockUrl}/503`);
    }

    public login(params: any): Observable<any> {
        return this.httpClient.post(`${this.apiUrl}/auth/login`, {
            ...params
        }).pipe(
            map((response: any) => {
                this.cookieService.set("accessToken", response.accessToken);
                this.cookieService.set("refreshToken", response.refreshToken);

                return response;
            }));
    }

    public getCurrentUser(): Observable<any> {
        return this.httpClient.get(`${this.apiUrl}/auth/me`);
    }

    public refreshToken(): Observable<any> {
        return this.httpClient.post(`${this.apiUrl}/auth/refresh`, {
            refreshToken: this.cookieService.get("refreshToken"),
            expiresInMins: 1
        }).pipe(
            map((response: any) => {
                this.cookieService.set("accessToken", response.accessToken);
                this.cookieService.set("refreshToken", response.refreshToken);

                return response;
            })
        );
    }
}