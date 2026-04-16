import { Request, Response } from "express";
import { BookModel } from "../../infrastructure/models/bookModel";
import { BookServiceImp } from "../../infrastructure/services/bookServiceIMP";
import { BookService } from "../../domain/services/bookService";

export class BookController {

    private rs: BookService;

    constructor() {
        this.rs = new BookServiceImp();
    }

    async findAllBook(req: Request, res: Response) {
        console.log("FindAllBooks");
        try {
            const roles: BookModel[] = await this.rs.getAllBook();
            res.status(200).json(roles);
        } catch (error) {
            res.status(500).json({ message: "Books no encontrados por el error:", error });
        }
    }
    async findBookByID(req: Request, res: Response) {
        console.log("FindBookByID");
        try {
            const roles: BookModel | null = await this.rs.getBookByID(Number(req.params.id));
            if (roles === null) {
                res.status(404).json({ message: "Book no encontrado por ID" });
                return;
            }
            res.status(200).json(roles);
        } catch (error) {
            res.status(500).json({ message: "Book no encontrado por error" + error });
        }

    }
    async createBook(req: Request, res: Response) {
        try {
            const new_roles = await this.rs.createBook(req.body.book, req.body.author_id);
            res.status(201).json(new_roles);
        } catch (error) {
            res.status(500).json({ message: "Error al crear Book", error });
        }
    }
    async updateBook(req: Request, res: Response): Promise<void> {
        try {
            const update_data = await this.rs.updateBook(Number(req.params.id), req.body);
            if (!update_data) {
                res.status(404).json({ message: "Book no encontrado" })
            }
            res.json(update_data)
        } catch (error) {
            res.status(500).json({ message: "Error al actualizar el Book por error:", error });
        }
    }
    async deleteBook(req: Request, res: Response): Promise<void> {
        try {
            const delete_roles = await this.rs.deleteBook(Number(req.params.id));
            if (!delete_roles) {
                res.status(404).json({ message: "Book no encontrado" })
            }
            res.json({ message: "Book eliminado correctamente" })
        } catch (error) {
            res.status(500).json({ message: "Error al eliminar el Book por error:", error });
        }
    }
}