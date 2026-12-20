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

        // How a UTF-8 decoder finds character boundaries
        //
        // Input is a flat list of bytes with no separators between characters:
        //   [104, 227, 129, 147, 101]
        //
        // Every byte announces its own role by its value:
        //   0   - 127  -> complete character by itself (1 byte)
        //   128 - 191  -> continuation byte (belongs to a character that started earlier)
        //   192 - 223  -> starts a 2-byte character
        //   224 - 239  -> starts a 3-byte character
        //   240 - 247  -> starts a 4-byte character
        //
        // Trace of [104, 227, 129, 147, 101]:
        //   104 -> 0-127, complete       -> "h"
        //   227 -> 224-239, 3-byte start -> take 227 + next 2 bytes (129, 147) -> "こ"
        //   101 -> 0-127, complete       -> "e"

        // i = index of the first byte of the current character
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
