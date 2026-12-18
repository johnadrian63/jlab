import { Component, Signal, signal } from "@angular/core";
import { email, form, FormField, FormRoot, max, min, minLength, required, SchemaPathTree, validate } from "@angular/forms/signals";

import { validateInterest } from "./validator";
import { IKeyValue, IRegister } from "./signal.form.validation.model";
import { FormFieldValidatePipe } from "../../../shared/form-field-validate/form.field.validate.pipe";
import { FormFieldValidate } from "../../../shared/form-field-validate/form.field.validate";

function InterestSchema(interest: SchemaPathTree<IKeyValue>) {
    required(interest.value, {
        message: "Please select interest."
    });
}

@Component({
    selector: "app-signal-form-validation",
    templateUrl: "./signal.form.validation.html",
    imports: [FormRoot, FormField, FormFieldValidatePipe, FormFieldValidate]
})
export class SignalFormError {
    public readonly formModel = signal<IRegister>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        age: 0,
        birthday: "",
        gender: "",
        country: "",
        accountType: "",
        interest: [],
        notifications: []
    });

    public readonly accountTypeList: Signal<IKeyValue[]> = signal([
        {
            value: "personal",
            text: "Personal",
        },
        {
            value: "business",
            text: "Business",
        },
        {
            value: "developer",
            text: "Developer",
        }
    ]).asReadonly();

    public readonly genderList: Signal<IKeyValue[]> = signal([
        {
            value: "male",
            text: "Male",
        },
        {
            value: "female",
            text: "Female",
        },
        {
            value: "other",
            text: "Other",
        },
        {
            value: "preferNotToSay",
            text: "Prefer not to say"
        }
    ]).asReadonly();

    public readonly countryList: Signal<IKeyValue[]> = signal([
        {
            value: "philippines",
            text: "Philippines",
        },
        {
            value: "singapore",
            text: "Singapore"
        },
        {
            value: "japan",
            text: "Japan",
        },
        {
            value: "australia",
            text: "Australia",
        },
        {
            value: "united-states",
            text: "United States",
        },
        {
            value: "united-kingdom",
            text: "United Kingdom",
        },
    ]);

    public readonly interestList: Signal<IKeyValue[]> = signal([
        {
            value: "technology",
            text: "technology",
        },
        {
            value: "programming",
            text: "Programming",
        },
        {
            value: "design",
            text: "Design",
        },
        {
            value: "gaming",
            text: "Gaming",
        },
        {
            value: "travel",
            text: "Travel",
        },
        {
            value: "photography",
            text: "Photography",
        },
    ]);

    public readonly form = form(this.formModel,
        (schemaPath) => {
            // firstName validation
            required(schemaPath.firstName, {
                message: "First name is required."
            });
            minLength(schemaPath.firstName, 10, {
                message: "First name should not be less than 10 characters"
            });

            // lastName validation
            required(schemaPath.lastName, {
                message: "Last name is required."
            });

            // email validation
            required(schemaPath.email, {
                message: "Email is required."
            });
            email(schemaPath.email, {
                message: "Please enter a valid email."
            });

            // invalid age
            max(schemaPath.age, 100, {
                message: "Invalid age."
            });
            min(schemaPath.age, 18, {
                message: "Invalid age."
            });

            // gender validation
            required(schemaPath.gender, {
                message: "Please select a gender."
            });

            // country validation
            required(schemaPath.country, {
                message: "Please select a country."
            });

            // accountType validation
            required(schemaPath.accountType, {
                message: "Please select account type."
            });

            // interest validation
            // applyEach(schemaPath.interest);

            validateInterest(schemaPath.interest, {
                message: "Please select interest."
            });

            validate(schemaPath.interest, ({ value }) => {
                console.log(value());
            });
        },
        {
            submission: {
                action: async (): Promise<void> => {

                    const data = this.form.firstName()
                }
            }
        });

    public toggleInterest(interest: string, checked: boolean): void {
        this.form.interest().value.update((list) => {
            if (checked) {
                list.push(interest);

                return [...list];
            }

            return list.filter((currentList: string) => !currentList.includes(interest));
        });
    };
}