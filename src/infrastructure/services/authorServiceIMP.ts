import { AuthorModel } from "../models/authorModel";
import { AuthorService } from "../../domain/services/authorService";

export class AuthorServiceImp implements AuthorService {
//se usará cuando se necesite actualizar unicamente el perfil sin necesidad de tocar los datos del usuario, como en el caso de actualizar el password
    async getAuthorByID(user_id: number): Promise<AuthorModel | null> {
        return await AuthorModel.findByPk(user_id);
    }
//se usará cuando el usuario solo se registra con email y username y luego quiera completar su perfil con los datos faltantes
    async createAuthor(author: Partial<AuthorModel>): Promise<AuthorModel> {
        return await AuthorModel.create(author);
    }
//se usara para actualizar solo los datos del perfil sin tocar el email, username y password
    async updateAuthor(user_id: number, author: Partial<AuthorModel>): Promise<AuthorModel | null> {
        const lineasActualizadas = await AuthorModel.update(author, { where: { idTBauthor: user_id } });
        if (lineasActualizadas[0] === 0) return null;
        return await this.getAuthorByID(user_id);
    }
//eliminar autor por ID
    async deleteAuthor(user_id: number): Promise<boolean> {
        const deletedCount = await AuthorModel.destroy({ where: { idTBauthor: user_id } });
        return deletedCount > 0;
    }
}