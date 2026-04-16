import { UserModel } from "../../infrastructure/models/userModel";
import { UserService } from "../../domain/services/userService";
import { Transaction } from "sequelize";
import { sequal } from "../database/mysqlSequal";

export class UserServiceImp implements UserService {

//obtener todos los usuarios
    async getAllUser(): Promise<UserModel[]> {
        return await UserModel.findAll();
    }
//obtener usuario por ID
    async getUserByID(user_id: number): Promise<UserModel | null> {
        return await UserModel.findByPk(user_id);
    }
//obtener usuario por username
    async getUserByUsername(username: string): Promise<UserModel | null> {
        return await UserModel.findOne({ where: { username } });
    }
//crear usuario junto con su perfil asociado para asignar user_id automáticamente
    async createUser(user: Partial<UserModel>): Promise<UserModel> {
        return await UserModel.create(user);
    }
//actualizar datos del usuario sin tocar el password, para eso se usará el servicio de perfil
    async updateUser(user_id: number, user: Partial<UserModel>): Promise<UserModel | null> {
        const lineasActualizadas = await UserModel.update(user, { where: { idTBuser: user_id } });
        if (lineasActualizadas[0] === 0) return null;
        return await UserModel.findByPk(user_id);
    }

//eliminar usuario por ID
    async deleteUser(user_id: number): Promise<boolean> {
        const deletedCount = await UserModel.destroy({ where: { idTBuser: user_id } });
        return deletedCount > 0;
    }
}