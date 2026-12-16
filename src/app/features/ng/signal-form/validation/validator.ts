import { SchemaPath, validate } from "@angular/forms/signals";

export function validateInterest(path: SchemaPath<string[]>, options?: { message?: string }) {
    validate(path, ({ value }) => {
        if (value().length === 0) {
            return {
                kind: "interest",
                message: options?.message || "Please select interest."
            };
        }

        return null;
    });
}