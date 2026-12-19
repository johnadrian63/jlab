import { Service, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Service()
export class PocSseService {
    public connectWithEventSource(url: string): Observable<MessageEvent> {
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

    public async connectWithFetch(url: string, cb: (message: any) => void): Promise<void> {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Accept": "text/event-stream",
                "Content-Type": "application/json",
            },
        });

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();

        let buffer = signal("");
        
        try {
            while (true) {
                const { value, done } = await reader!.read();

                if (done) {
                    break;
                }

                buffer.update((buff: string) => {
                    buff += decoder.decode(value, {
                        stream: true
                    });

                    return buff;
                });

                const events = buffer().split("\n\n");

                buffer.set(events.pop() ?? "");

                for (const event of events) {
                    const data = event.split("\n")
                        .find((line) => line.startsWith("data:"))

                    if (!data) {
                        continue;
                    }

                    const payload = JSON.parse(data.slice(5).trim());

                    cb(payload);
                }
            }
        } catch (error) {
            console.error(error);
        }
    }
}
