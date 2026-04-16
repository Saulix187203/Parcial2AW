import {
    Table,
    Column,
    DataType,
    Model,
    PrimaryKey,
    AutoIncrement,
    AllowNull,
    ForeignKey
} from 'sequelize-typescript';
import { AuthorModel } from './authorModel';
import { BookModel } from './bookModel';
//profile_role
@Table({
    tableName: "TBbookAuthor",
    timestamps: false,
})
export class BookAuthorModel extends Model {
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    idTBbookAuthor!: number;
    
    @ForeignKey(() => AuthorModel)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    author_id!: number;

    @ForeignKey(() => BookModel)
    @AllowNull(false)
    @Column(DataType.INTEGER)
    book_id!: number;

}