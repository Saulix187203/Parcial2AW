import { Request, Response } from "express";
import { AuthorService } from "../../domain/services/authorService";
import { AuthorServiceImp } from "../../infrastructure/services/authorServiceIMP";
import { AuthorModel } from "../../infrastructure/models/authorModel";


export class AuthorController {
    private as: AuthorService;

    constructor() {
        this.as = new AuthorServiceImp();
    }

    async findAuthorByUserID(req: Request, res: Response) {
        console.log("FindAuthorByUserID");
        try {
            const author: AuthorModel | null = await this.as.getAuthorByID(Number(req.params.id));
            if (author === null) {
                res.status(404).json({ message: "Autor no encontrado" });
                return;
            }
            res.status(200).json(author);
        } catch (error) {
            res.status(500).json({ message: "Autor no encontrado por el error:", error });
        }

    }
    async createAuthor(req: Request, res: Response) {
        try {
            const new_author = await this.as.createAuthor(req.body);
            res.status(201).json(new_author);
        } catch (error) {
            res.status(500).json({ message: "Error al crear Autor por el error: ", error });
        }
    }
    async updateAuthor(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            const update_author = await this.as.updateAuthor(id, req.body);
            if (!update_author) {
                res.status(404).json({ message: "Autor no encontrado" })
            }
            res.json(update_author)
        } catch (error) {
            res.status(500).json({ message: "Error al actualizar el Autor", error });
        }
    }
    async deleteAuthor(req: Request, res: Response): Promise<void> {
        try {
            const delete_author = await this.as.deleteAuthor(Number(req.params.id));
            if (!delete_author) {
                res.status(404).json({ message: "Autor no encontrado" })
            }
            res.json({ message: "Autor eliminado correctamente" })
        } catch (error) {
            res.status(500).json({ message: "Error al eliminar el Autor por error:", error });
        }
    }
}