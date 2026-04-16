import { Sequelize } from "sequelize-typescript";
import { UserModel } from "../models/userModel";
import dotenv from 'dotenv';
import { AuthorModel } from "../models/authorModel";
import { BookModel } from "../models/bookModel";
import { BookAuthorModel } from "../models/bookAuthorModel";
/* import { CategoryModel } from "../models/categoryModel";
import { CategoryBookModel } from "../models/categoryBookModel";
import { BookingModel } from "../models/bookingModel";
import { BookingBookModel } from "../models/bookingBookModel"; */

dotenv.config();
export const sequal = new Sequelize({
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT as any,
    port: Number(process.env.DB_PORT),
    models: [
        UserModel,
        AuthorModel,
        BookModel,
        BookAuthorModel/* ,
        CategoryModel,
        CategoryBookModel,
        BookingModel,
        BookingBookModel */
    ],
});
export const connectDB = async () => {
    try {
        await sequal.authenticate();
        console.log(`Connected to the database of ${sequal.options.database} on the port ${sequal.options.port}`);
    } catch (error) {
        console.error('Cannot connect to the database', error);
    }
};