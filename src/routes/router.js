import { Router } from "express";
import authRouter from "./auth.routes.js";
import userRouter from "./user.routes.js";
import spotRouter from "./spot.routes.js";

// Crea el router principal de la API
const router = Router();

//Ruta para comprobar que la api funciona
router.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "Spotmap api is running"
    });
});


// Agrupamos las rutas de autenticación
router.use("/auth", authRouter);
router.use("/admin/users", userRouter);

// Agrupamos las rutas de spots
router.use("/spots", spotRouter);

export default router;