import { ActivatedRouteSnapshot, CanActivate, CanActivateFn, Router, RouterStateSnapshot } from "@angular/router"
import { AuthService } from "./auth.service"
import { inject } from "@angular/core";
import { catchError, map, Observable, throwError } from "rxjs";
import { IAuthUser } from "./auth.model";

export const authGuard: CanActivateFn = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    return authService.getCurrentUser()
        .pipe(
            map((currentUser: IAuthUser) => {
                return true;
            }),
            catchError(() => {
                return router.navigateByUrl("/demo/cms/login")
            }),
        );

}