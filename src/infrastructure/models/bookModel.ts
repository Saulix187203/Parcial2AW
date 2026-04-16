import {
    Table,
    Column,
    DataType,
    Model,
    PrimaryKey,
    AutoIncrement,
    AllowNull,
    BelongsToMany
} from 'sequelize-typescript';
import { AuthorModel } from './authorModel';
import { BookAuthorModel } from './bookAuthorModel';
/* import { CategoryModel } from './categoryModel';
import { BookingModel } from './bookingModel';
import { BookingBookModel } from './bookingBookModel'; */
//rol
@Table({
    tableName: "TBbook",
    timestamps: false,
})
export class BookModel extends Model {
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    idTBbook!: number;

    @AllowNull(false)
    @Column(DataType.STRING(45))
    title!: string;

    @AllowNull(false)
    @Column(DataType.STRING(45))
    editorial!: string;

    @AllowNull(false)
    @Column(DataType.DATE)
    launchdate!: Date;

    @AllowNull(true)
    @Column(DataType.INTEGER)
    pages_id!: number;//otra implementación aparte segun mi lógica es tener una tabla de paginas y evitar recursión de datos

    @AllowNull(true)
    @Column(DataType.INTEGER)
    languaje_id!: number;//otra implementación de muchos a muchos

    @AllowNull(false)
    @Column(DataType.BOOLEAN)
    booking!: boolean;

    @AllowNull(true)
    @Column(DataType.STRING(255))
    description!: string;

    @BelongsToMany(() => AuthorModel, {
        through: () => BookAuthorModel,
        foreignKey: 'book_id',// Clave foránea en BookAuthorModel que apunta a BookModel
        otherKey: 'author_id'// Clave foránea en BookAuthorModel que apunta a AuthorModel
    })
    authors?: AuthorModel[];

    /* @BelongsToMany(() => CategoryModel, {
        through: () => BookAuthorModel,
        foreignKey: 'book_id',// Clave foránea en BookAuthorModel que apunta a BookModel
        otherKey: 'category_id'// Clave foránea en BookAuthorModel que apunta a CategoryModel
    })
    categories?: CategoryModel[];

    @BelongsToMany(() => BookingModel, {
        through: () => BookingBookModel,
        foreignKey: 'book_id',// Clave foránea en BookingBookModel que apunta a BookModel
        otherKey: 'booking_id'// Clave foránea en BookingBookModel que apunta a BookingModel
    })
    bookings?: BookingModel[]; */

}
