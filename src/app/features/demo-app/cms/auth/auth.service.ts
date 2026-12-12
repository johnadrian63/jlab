
import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ILogin } from "./auth.model";
import { Observable } from "rxjs";

@Injectable()
export class AuthService {
    private readonly apiUrl: string = "https://dummyjson.com/auth/login";

    private readonly httpClient = inject(HttpClient);

    public login(param: ILogin): Observable<any> {
        return this.httpClient.post(this.apiUrl, JSON.stringify(param));
    }
}
