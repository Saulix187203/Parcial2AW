import { AuthorModel } from "../../infrastructure/models/authorModel";
import { BookAuthorModel } from "../../infrastructure/models/bookAuthorModel";
import { Transaction } from "sequelize";
import { BookModel } from "../../infrastructure/models/bookModel";

export interface BookAuthorService {
    getBookByAuthor(author_id: number):Promise<BookAuthorModel[]| null>;
    getAuthorByBook(book_id: number):Promise<BookAuthorModel[]| null>;
    createBookAuthor(bookAuthor: Partial<BookAuthorModel>,author: Partial<AuthorModel>,book: Partial<BookModel>, transaction?: Transaction):Promise<BookAuthorModel | null>;
    updateBookAuthor(id: number, bookAuthor: Partial<BookAuthorModel>):Promise<BookAuthorModel| null>;
    deleteBookAuthor(id: number):Promise<boolean>;
}