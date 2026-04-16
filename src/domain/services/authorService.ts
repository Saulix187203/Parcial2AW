import { AuthorModel } from "../../infrastructure/models/authorModel";

export interface AuthorService{
    getAuthorByID(id: number):Promise<AuthorModel| null>;
    createAuthor(author: Partial<AuthorModel>):Promise<AuthorModel>;
    updateAuthor(id: number, author: Partial<AuthorModel>):Promise<AuthorModel| null>;
    deleteAuthor(id: number):Promise<boolean>;
}