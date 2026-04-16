import { UserModel } from "../../infrastructure/models/userModel";

export interface UserService{
    getAllUser(): Promise<UserModel[]>;
    getUserByID(id: number):Promise<UserModel | null>;
    getUserByUsername(username: string):Promise<UserModel | null>;
    createUser(user: Partial<UserModel>):Promise<UserModel>;
    updateUser(id: number, user: Partial<UserModel>):Promise<UserModel | null>;
    deleteUser(id: number):Promise<boolean>;

}