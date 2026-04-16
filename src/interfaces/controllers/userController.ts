import { Request, Response } from "express";
import { UserModel } from "../../infrastructure/models/userModel";
import { UserService } from "../../domain/services/userService";
import { UserServiceImp } from "../../infrastructure/services/userServiceIMP";

export class UserController {

    private us: UserService;

    constructor() {
        this.us = new UserServiceImp();
    }

    async findAllUser(req: Request, res: Response) {
        console.log("FindAllUsers");
        try {
            const users: UserModel[] = await this.us.getAllUser();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: "Usuarios no encontrados por el error:", error });
        }
    }
    async findUserByID(req: Request, res: Response) {
        console.log("FindUserByID");
        try {
            const users: UserModel | null = await this.us.getUserByID(Number(req.params.id));
            if (users === null) {
                res.status(404).json({ message: "Usuario no encontrado por ID" });
                return;
            }
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: "Usuario no encontrado por error" + error });
        }

    }
    async findUserByUsername(req: Request, res: Response) {
        console.log("FindUserByUsername");
        try {
            const users: UserModel | null = await this.us.getUserByUsername(req.params.username);
            if (users === null) {
                res.status(404).json({ message: "Usuario no encontrado por nombre de usuario" });
                return;
            }
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ message: "Usuario no encontrados por error:", error });
        }
    }
    async createUser(req: Request, res: Response) {
        try {
            const new_user = await this.us.createUser(req.body);
            res.status(201).json(new_user);
        } catch (error) {
            res.status(500).json({ message: "Error al crear Usuario", error });
        }
    }
    async updateUserData(req: Request, res: Response): Promise<void> {
        try {
            const update_data = await this.us.updateUser(Number(req.params.id), req.body);
            if (!update_data) {
                res.status(404).json({ message: "Usuario no encontrado" })
            }
            res.json(update_data)
        } catch (error) {
            res.status(500).json({ message: "Error al actualizar el Usuario por error:", error });
        }
    }
    async deleteUser(req: Request, res: Response): Promise<void> {
        try {
            const delete_users = await this.us.deleteUser(Number(req.params.id));
            if (!delete_users) {
                res.status(404).json({ message: "Usuario no encontrado" })
            }
            res.json({ message: "Usuario eliminado correctamente" })
        } catch (error) {
            res.status(500).json({ message: "Error al eliminar el Usuario por error:", error });
        }
    }
}