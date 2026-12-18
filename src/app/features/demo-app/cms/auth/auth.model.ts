export interface ILogin {
    username: string;
    password: string;
    expiresInMins?: number;
}

export interface IAuthUser {
    accessToken: string;
    email: string;
    firstName: string;
    gender: string;
    id: number;
    image: string;
    lastName: string;
    refreshToken: string;
    username: string;
}