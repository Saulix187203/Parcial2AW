import { AuthorModel } from "../../infrastructure/models/authorModel";
import { BookModel } from "../../infrastructure/models/bookModel";

export interface BookService{
    getAllBook(): Promise<BookModel[]>;
    getBookByID(id: number):Promise<BookModel | null>;
    createBook(book: Partial<BookModel>,author_id: number[]):Promise<BookModel>;
    updateBook(id: number, book: Partial<BookModel>):Promise<BookModel | null>;
    deleteBook(id: number):Promise<boolean>;
}