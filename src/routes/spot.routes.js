import { Router } from "express";
import spotController from "../controllers/spot.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import reviewRouter from "./review.routes.js";

// Creamos el router de spots
const spotRouter = Router();

// Rutas de reseñas asociadas a un spot
spotRouter.use("/:spotId/reviews", reviewRouter);

// Consultar todos los spots
spotRouter.get("/", spotController.getAll);

// Consultar un spot por su ID
spotRouter.get("/:id", spotController.getById);

// Crear un spot
spotRouter.post("/", isAuthenticated, spotController.create);

// Actualizar un spot
spotRouter.patch("/:id", isAuthenticated, spotController.update);

// Eliminar un spot
spotRouter.delete("/:id", isAuthenticated, spotController.remove);

// Exportamos el router
export default spotRouter;