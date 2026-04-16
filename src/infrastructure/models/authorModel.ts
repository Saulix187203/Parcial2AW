import {
    Table,
    Column,
    DataType,
    Model,
    PrimaryKey,
    AutoIncrement,
    AllowNull,
    BelongsToMany,
} from 'sequelize-typescript';
import { BookModel } from './bookModel';
import { BookAuthorModel } from './bookAuthorModel';
//profile
@Table({
    tableName: "TBauthor",
    timestamps: false,
})
export class AuthorModel extends Model {
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    idTBauthor!: number;

    @AllowNull(false)
    @Column(DataType.STRING(45))
    name!: string;

    @AllowNull(false)
    @Column(DataType.STRING(45))
    lastname!: string;

    @AllowNull(true)
    @Column(DataType.DATE)
    birthdate!: Date;

    @AllowNull(true)
    @Column(DataType.BOOLEAN)
    gender!: boolean;

    @AllowNull(true)
    @Column(DataType.STRING(255))
    biography!: string;

    @BelongsToMany(() => BookModel, {
        through: () => BookAuthorModel,
        foreignKey: 'author_id',// Clave foránea en BookAuthorModel que apunta a AuthorModel
        otherKey: 'book_id'// Clave foránea en BookAuthorModel que apunta a BookModel
    })
    books?: BookModel[];// Relación muchos a muchos con BookModel a través de BookAuthorModel

}