import { connectDB } from "./mysqlSequal";
import { sequal } from "./mysqlSequal";
import { 
RegisterRequestUser,
RegisterRequestAuthor,
RegisterRequestBook,
RegisterRequestBookAuthor/* ,
RegisterRequestCategory,
RegisterRequestBooking,
RegisterRequestBookingBook,

RegisterRequestCategoryBook */
} from "../models/registerModels";

export const initDatabase = async () => {
    await connectDB();
    RegisterRequestUser();
    RegisterRequestAuthor();
    RegisterRequestBook();
    RegisterRequestBookAuthor();
/*     RegisterRequestCategory();
    RegisterRequestBooking();
    RegisterRequestBookingBook();
    RegisterRequestCategoryBook();
 */
    await sequal.sync({ force: true }); // Forzar recreación de tablas para sincronizar con modelos solo para desarrollo, no usar en producción
}
//uso de registro de modelos para la base de datos