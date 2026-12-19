import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class PocSseService {
    connect(url: string): Observable<MessageEvent> {
        return new Observable<MessageEvent>((sub) => {
            const eventSource = new EventSource(url);

            eventSource.onmessage = ({ data }) => {
                sub.next(JSON.parse(data));
            };

            eventSource.onerror = (error) => {
                sub.error(error);
            };

            return () => eventSource.close();
        });
    }
}
