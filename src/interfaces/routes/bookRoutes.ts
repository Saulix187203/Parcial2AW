import { Router } from "express";
import { BookController } from "../controllers/bookController";

const router = Router();
const rsc = new BookController();

// La ruta base para este router es: http://localhost:3000/api/users

router.get('/', rsc.findAllBook.bind(rsc)); // http://localhost:3000/api/users/
router.get('/id/:id', rsc.findBookByID.bind(rsc)); // http://localhost:3000/api/users/:id
router.post('/create', rsc.createBook.bind(rsc)); // http://localhost:3000/api/users/
router.put('/update/:id', rsc.updateBook.bind(rsc)); // http://localhost:3000/api/users/data/:id
router.delete('/delete/:id', rsc.deleteBook.bind(rsc)); // http://localhost:3000/api/users/delete/:id
export default router;