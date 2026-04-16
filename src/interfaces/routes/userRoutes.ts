import { Router } from "express";
import { UserController } from "../controllers/userController";

const router = Router();
const usc = new UserController();

// La ruta base para este router es: http://localhost:3000/api/users

router.get('/', usc.findAllUser.bind(usc)); // http://localhost:3000/api/users/
router.get('/id/:id', usc.findUserByID.bind(usc)); // http://localhost:3000/api/users/:id
router.get('/username/:username', usc.findUserByUsername.bind(usc)); // http://localhost:3000/api/users/username/:username
router.post('/create', usc.createUser.bind(usc)); // http://localhost:3000/api/users/create
router.put('/update/:id', usc.updateUserData.bind(usc)); // http://localhost:3000/api/users/update/:id
router.delete('/delete/:id', usc.deleteUser.bind(usc)); // http://localhost:3000/api/users/delete/:id
export default router;