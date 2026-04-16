import { BookService } from "../../domain/services/bookService";
import { AuthorModel } from "../models/authorModel";
import { BookModel } from "../models/bookModel";
import { BookAuthorModel } from "../models/bookAuthorModel";
import { sequal } from "../database/mysqlSequal";


export class BookServiceImp implements BookService {

    //obtener todos los bookes
    async getAllBook(): Promise<BookModel[]> {
        return await BookModel.findAll();
    }
    //obtener book por ID
    async getBookByID(booke_id: number): Promise<BookModel | null> {
        return await BookModel.findByPk(booke_id);
    }
    //crear book
    async createBook(book: Partial<BookModel>, author_id: number[]): Promise<BookModel> {

        const transaction = await sequal.transaction();

        try {

            const newBook = await BookModel.create(book, { transaction });

            if (author_id?.length) {
                const uniqueAuthorIds = [...new Set(author_id)];
                await newBook.$set("authors", uniqueAuthorIds, { transaction });
            }

            await transaction.commit();

            return await BookModel.findByPk(newBook.idTBbook, {
                include: [AuthorModel]
            }) as BookModel;

        } catch (error) {

            await transaction.rollback();
            throw error;

        }
    }

    //actualizar book
    async updateBook(book_id: number, booke: Partial<BookModel>): Promise<BookModel | null> {
        const lineasActualizadas = await BookModel.update(booke, { where: { idTBbook: book_id } });
        if (lineasActualizadas[0] === 0) return null;
        return await this.getBookByID(book_id);
    }
    //eliminar book
    async deleteBook(booke_id: number): Promise<boolean> {
        const lineasEliminadas = await BookModel.destroy({ where: { idTBbook: booke_id } });
        return lineasEliminadas > 0;
    }
}