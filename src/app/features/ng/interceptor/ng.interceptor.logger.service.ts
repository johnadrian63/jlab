import { Service } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ILoggerStatus {
    message: string;
    statusCode: number;
}

@Service()
export class NgInterceptorLoggerService {
    private logger: BehaviorSubject<ILoggerStatus | null> = new BehaviorSubject<ILoggerStatus | null>(null);

    public log(data: ILoggerStatus): void {
        this.logger.next(data);
    }

    public getLogs(): Observable<ILoggerStatus | null> {
        return this.logger.asObservable();
    }
}
