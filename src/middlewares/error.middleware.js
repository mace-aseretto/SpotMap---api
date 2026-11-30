import mongoose from "mongoose";
import { HttpError } from "../utils/HttpError.js";


// Gestiona las rutas indexistentes 
export const notFound = (req, res, next) => {
    next(new HttpError(404, `No existe la ruta ${req.method} ${req.originalUrl}`));
};


// Gestiona los errores de la aplicación 
export const errorHandler = (err, req, res, next) => { 
    
    if (err instanceof HttpError) {
         return res.status(err.status).json({
      error: err.message
    });
  }
     if (err instanceof mongoose.Error.ValidationError) {
    const details = {};
    for (const [field, fieldError] of Object.entries(err.errors)) {
      details[field] = fieldError.message;
    }
return res.status(400).json({
      error: "Hay datos que no son válidos",
      details
    });
  }
    if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      error: "El identificador no es válido"
    });
  }

    if (err.code === 11000) {
    return res.status(409).json({
      error: "Ya existe un registro con ese valor único"
    });
  }

  if (err.type === "entity.parse.failed") {


    return res.status(400).json({
      error: "El JSON enviado no es válido"
    });
  }

  console.error(err);

  return res.status(500).json({
    error: "Error interno del servidor"
  });
};