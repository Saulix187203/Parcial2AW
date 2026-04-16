import { Router } from "express";
import { BookAuthorController } from "../controllers/bookAuthorController";

const router = Router();
const bac = new BookAuthorController();

// La ruta base para este router es: http://localhost:3000/api/book-authors

router.get('/books-by-author/:author_id', bac.findBookByAuthor.bind(bac)); // http://localhost:3000/api/book-authors/books-by-author/:author_id
router.get('/authors-by-book/:book_id', bac.findAuthorByBook.bind(bac)); // http://localhost:3000/api/book-authors/authors-by-book/:book_id
router.post('/', bac.createBookAuthor.bind(bac)); // http://localhost:3000/api/book-authors/
router.put('/update/:id', bac.updateBookAuthor.bind(bac)); // http://localhost:3000/api/book-authors/update/:id
router.delete('/delete/:id', bac.deleteBookAuthor.bind(bac)); // http://localhost:3000/api/book-authors/delete/:id

export default router;
