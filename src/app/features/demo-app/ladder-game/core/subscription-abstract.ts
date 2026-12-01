import { Component, OnDestroy } from "@angular/core";
import { Observable, Subject } from "rxjs";

@Component({
    template: ""
})
export abstract class SubscriptionAbstract implements OnDestroy {
    protected destroyInterceptor$: Subject<boolean> = new Subject();

    getDestroyInterceptor(): Observable<boolean> {
        // disallow mutation: getDestroyInterceptor().next() is not allowed
        return this.destroyInterceptor$.asObservable();
    }

    destroySubscriptions(): void {
        this.destroyInterceptor$.next(true);
        this.destroyInterceptor$.unsubscribe();
    }

    ngOnDestroy(): void {
        this.destroySubscriptions();
    }
}
