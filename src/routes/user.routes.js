import { Router } from "express";
import userController from "../controllers/user.controller.js";
import { isAuthenticated, isAdmin } from "../middlewares/auth.middleware.js";

// Creamos el router de usuarios
const userRouter = Router();

// Ruta exclusiva para administradores
userRouter.get(
  "/",
  isAuthenticated,
  isAdmin,
  userController.getAll
);

// Exportamos el router
export default userRouter;