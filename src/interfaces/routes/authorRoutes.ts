import { Router } from "express";
import { AuthorController } from "../controllers/authorController";

const router = Router();
const asc = new AuthorController();

// La ruta base para este router es: http://localhost:3000/api/authors

router.get('/id/:id', asc.findAuthorByUserID.bind(asc)); // http://localhost:3000/api/authors/:id
router.post('/create', asc.createAuthor.bind(asc)); // http://localhost:3000/api/authors/create
router.put('/update/:id', asc.updateAuthor.bind(asc)); // http://localhost:3000/api/authors/update/:id
router.delete('/delete/:id', asc.deleteAuthor.bind(asc)); // http://localhost:3000/api/authors/delete/:id
export default router;