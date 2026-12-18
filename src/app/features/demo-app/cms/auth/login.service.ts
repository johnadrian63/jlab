
import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { IAuthUser, ILogin } from "./auth.model";
import { Observable } from "rxjs";

@Injectable()
export class LoginService {
    private readonly apiUrl: string = "https://dummyjson.com/auth/login";

    private readonly httpClient = inject(HttpClient);

    public login(param: ILogin): Observable<IAuthUser> {
        return this.httpClient.post<IAuthUser>(this.apiUrl, param);
    }
}