import { Router } from "express";
import authController from "../controllers/auth.controller.js";


const authRouter = Router();


// Ruta para registrar usuarios
authRouter.post("/register", authController.register);


// Ruta para iniciar sesión
authRouter.post("/login", authController.login);

// Exportamos el router
export default authRouter;