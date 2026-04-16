import { Request, Response } from "express";
import { BookAuthorService } from "../../domain/services/bookAuthorService";
import { BookAuthorServiceImp } from "../../infrastructure/services/bookAuthorServiceIMP";
import { BookAuthorModel } from "../../infrastructure/models/bookAuthorModel";


export class BookAuthorController {
    private bas: BookAuthorService;

    constructor() {
        this.bas = new BookAuthorServiceImp();
    }

    async findBookByAuthor(req: Request, res: Response) {
        console.log("FindBookByAuthor");
        try {
            const author_id = Number(req.params.author_id);
            const bookAuthors: BookAuthorModel[] | null = await this.bas.getBookByAuthor(author_id);
            if (!bookAuthors || bookAuthors.length === 0) {
                res.status(404).json({ message: "No se encontraron libros para este autor" });
                return;
            }
            res.status(200).json(bookAuthors);
        } catch (error) {
            res.status(500).json({ message: "Error al buscar libros del autor:", error });
        }
    }

    async findAuthorByBook(req: Request, res: Response) {
        console.log("FindAuthorByBook");
        try {
            const book_id = Number(req.params.book_id);
            const bookAuthors: BookAuthorModel[] | null = await this.bas.getAuthorByBook(book_id);
            if (!bookAuthors || bookAuthors.length === 0) {
                res.status(404).json({ message: "No se encontraron autores para este libro" });
                return;
            }
            res.status(200).json(bookAuthors);
        } catch (error) {
            res.status(500).json({ message: "Error al buscar autores del libro:", error });
        }
    }

    async createBookAuthor(req: Request, res: Response) {
        try {
            const new_bookAuthor = await this.bas.createBookAuthor(
                req.body.bookAuthor,
                req.body.author,
                req.body.book
            );
            if (!new_bookAuthor) {
                res.status(400).json({ message: "Error al crear la relación Libro-Autor" });
                return;
            }
            res.status(201).json(new_bookAuthor);
        } catch (error) {
            res.status(500).json({ message: "Error al crear la relación Libro-Autor", error });
        }
    }

    async updateBookAuthor(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);
            const update_bookAuthor = await this.bas.updateBookAuthor(id, req.body);
            if (!update_bookAuthor) {
                res.status(404).json({ message: "Relación Libro-Autor no encontrada" });
                return;
            }
            res.status(200).json(update_bookAuthor);
        } catch (error) {
            res.status(500).json({ message: "Error al actualizar la relación Libro-Autor:", error });
        }
    }

    async deleteBookAuthor(req: Request, res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);
            const bookAuthor_deleted = await this.bas.deleteBookAuthor(id);
            if (!bookAuthor_deleted) {
                res.status(404).json({ message: "Relación Libro-Autor no encontrada" });
                return;
            }
            res.status(200).json({ message: "Relación Libro-Autor eliminada correctamente" });
        } catch (error) {
            res.status(500).json({ message: "Error al eliminar la relación Libro-Autor:", error });
        }
    }
}
