import { UserModel } from "./userModel";
import { AuthorModel } from "./authorModel";
import { BookModel } from "./bookModel";
import { BookAuthorModel } from "./bookAuthorModel";
/* import { CategoryModel } from "./categoryModel";
import { BookingModel } from "./bookingModel";
import { BookingBookModel } from "./bookingBookModel";
import { CategoryBookModel } from "./categoryBookModel"; */


export const RegisterRequestUser = () => {
    return {UserModel};
}

export const RegisterRequestAuthor = () => {
    return {AuthorModel};
}

export const RegisterRequestBook = () => {
    return {BookModel};
}

export const RegisterRequestBookAuthor = () => {
    return {BookAuthorModel};
}

/* export const RegisterRequestCategory = () => {
    return {CategoryModel};
}

export const RegisterRequestBooking = () => {
    return {BookingModel};
}

export const RegisterRequestBookingBook = () => {
    return {BookingBookModel};
}

export const RegisterRequestCategoryBook = () => {
    return {CategoryBookModel};
} */
// aqui registramos los modelos para posteriormente usarlos en database