export interface UserLoginDto{
    username: string;
    password: string;
}
export interface UserRegisterDto{
    id: number;
    username: string;
    email: string;
    password_hash: string;
}
export interface UserRegisterResponse{
    id: number;
    username: string;
    email: string;
    password_hash: string;
}