export interface IKeyValue {
    value: string;
    text: string;
}
export interface ICheckbox extends IKeyValue {
    checked: boolean;
}

export interface IRegister {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    age: number;
    birthday: string;
    gender: string;
    country: string;
    accountType: string;
    interest: string[];
    notifications: string[];
}
