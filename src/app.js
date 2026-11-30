// Importa Express y CORS
import express from "express";
import cors from "cors";
import router from "./routes/router.js";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";

// Crea una instancia de Express
const app = express();

// Middlewares generales
app.use(cors());
app.use(express.json());
app.use("/api", router);
app.use(notFound);
app.use(errorHandler);

// Exporta la aplicación Express
export default app;

//