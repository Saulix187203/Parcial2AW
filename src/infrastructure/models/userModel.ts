import {
    Table,
    Column,
    DataType,
    Model,
    PrimaryKey,
    AutoIncrement,
    AllowNull,
    Unique,
    IsEmail,
    HasOne,
    HasMany
} from 'sequelize-typescript';

@Table({
    tableName: "TBuser",
    timestamps: false,// en producción se habilita para llevar el registro de creación de usuarios
})
export class UserModel extends Model {
    @PrimaryKey
    @AutoIncrement
    @Column(DataType.INTEGER)
    idTBuser!: number;

    @AllowNull(false)
    @Unique
    @Column(DataType.STRING(45))
    username!: string;

    @AllowNull(false)
    @Unique
    @IsEmail
    @Column(DataType.STRING(45))
    email!: string;

    @AllowNull(false)
    @Column(DataType.STRING(45))
    password_hash!: string;
}