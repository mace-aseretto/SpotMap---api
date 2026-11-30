import { Router } from "express";
import reviewController from "../controllers/review.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

// Creamos el router de reseñas
const reviewRouter = Router({ mergeParams: true });

// Obtener las reseñas de un spot
reviewRouter.get("/", reviewController.getBySpot);

// Crear una reseña
reviewRouter.post("/", isAuthenticated, reviewController.create);

// Actualizar una reseña
reviewRouter.patch("/:id", isAuthenticated, reviewController.update);

// Eliminar una reseña
reviewRouter.delete("/:id", isAuthenticated, reviewController.remove);

// Exportamos el router
export default reviewRouter;