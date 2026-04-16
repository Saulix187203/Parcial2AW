import { BookAuthorService } from "../../domain/services/bookAuthorService";
import { BookAuthorModel } from "../models/bookAuthorModel";


export class BookAuthorServiceImp implements BookAuthorService {

//obtener todos los bookes
    async getBookByAuthor(author_id: number): Promise<BookAuthorModel[]> {
        return await BookAuthorModel.findAll({ where: { author_id: author_id } });
    }
//obtener book por ID
    async getAuthorByBook(book_id: number): Promise<BookAuthorModel[] | null> {
        return await BookAuthorModel.findAll({ where: { book_id: book_id } });
    }
//crear book
    async createBookAuthor(booke: Partial<BookAuthorModel>): Promise<BookAuthorModel> {
        return await BookAuthorModel.create(booke);
    }
//actualizar book
    async updateBookAuthor(idTBbookAuthor: number, booke: Partial<BookAuthorModel>): Promise<BookAuthorModel | null> {
        const lineasActualizadas = await BookAuthorModel.update(booke, { where: { idTBbookAuthor: idTBbookAuthor } });
        if (lineasActualizadas[0] === 0) return null;
        return await BookAuthorModel.findOne({ where: { idTBbookAuthor: idTBbookAuthor } });
    }
//eliminar book
    async deleteBookAuthor(idTBbookAuthor: number): Promise<boolean> {
        const lineasEliminadas = await BookAuthorModel.destroy({ where: { idTBbookAuthor: idTBbookAuthor } });
        return lineasEliminadas > 0;
    }
}