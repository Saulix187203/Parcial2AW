import express from 'express';
import UserRoutes from './interfaces/routes/userRoutes';
import AuthorRoutes from './interfaces/routes/authorRoutes';
import BookRoutes from './interfaces/routes/bookRoutes';
import BookAuthorRoutes from './interfaces/routes/bookAuthorRoutes';
import dotenv from 'dotenv';
import { sequal } from './infrastructure/database/mysqlSequal';
import { initDatabase } from './infrastructure/database/initDatabase';
import cors from 'cors';


dotenv.config();

const express_port = process.env.EX_PORT ? parseInt(process.env.EX_PORT) : 3000;
const app = express();
//cors se usa antes de las rutas para permitir el acceso a la API desde otros dominios, como el frontend en Angular o React, que generalmente se ejecuta en un puerto diferente al del backend. Si no se configura correctamente, el navegador bloqueará las solicitudes debido a las políticas de CORS (Cross-Origin Resource Sharing).
app.use(cors({
    //origin: '*', // Permitir solicitudes desde cualquier origen
    origin: 'http://localhost:4200', // Permitir solicitudes solo desde este origen
    credentials: true, // Permitir el envío de cookies y credenciales
}));
// Middleware para parsear el cuerpo de las solicitudes como JSON
app.use(express.json());
app.use('/api/users', UserRoutes);
app.use('/api/authors', AuthorRoutes);
app.use('/api/books', BookRoutes); 
app.use('/api/book_authors', BookAuthorRoutes); // Importar rutas de BookAuthorRoutes

async function startServer() {
    await initDatabase();
    //funcion anonima ()) =>
    await sequal.sync(/* { alter: true } */) //alter true es para actualizar la base de datos sin perder los datos, pero no es recomendable en produccion, solo en desarrollo
        .then(
            () => {
                app.listen(express_port,
                    () => {
                        console.log(`The Express server is running on port ${express_port}`);
                    });
            })
        .catch((error) => {
            console.error('No se puede conectar a la Base de datos', error);
        })
}
startServer();