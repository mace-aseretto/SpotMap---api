import jwt from "jsonwebtoken";
import { HttpError } from "../utils/HttpError.js";
import { findById } from "../repositories/user.repository.js";


// Middleware de autenticación
export const isAuthenticated = async (req, res, next) => {

  // 1. Obtenemos la cabecera Authorization de la petición
  const authorization = req.headers.authorization;

  // 2. Comprobamos que exista y que utilice el formato Bearer
  if (!authorization || !authorization.startsWith("Bearer ")) {
    throw new HttpError(401, "Token de autenticación no proporcionado");
  }

  // 3. Extraemos el token de la cabecera
  const token = authorization.slice(7);

  // 4. Comprobamos que el token no esté vacío
  if (!token) {
    throw new HttpError(401, "Token de autenticación no proporcionado");
  }

  // 5. Verificamos que el token sea válido
  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new HttpError(401, "Token inválido o caducado");
  }

  // 6. Comprobamos que el token contenga un identificador
  if (
    typeof decoded !== "object" ||
    typeof decoded._id !== "string"
  ) {
    throw new HttpError(401, "Token inválido");
  }

  // 7. Buscamos al usuario en MongoDB mediante su ID
  const user = await findById(decoded._id);

  // 8. Comprobamos que el usuario siga existiendo
  if (!user) {
    throw new HttpError(401, "Usuario no encontrado");
  }

  // 9. Guardamos el usuario autenticado en la petición
  req.user = user;

  // 10. Permitimos continuar con la siguiente función
  next();
};


// Middleware de autorización para administradores
export const isAdmin = (req, res, next) => {

  // Comprobamos que haya un usuario autenticado
  if (!req.user) {
    throw new HttpError(401, "Usuario no autenticado");
  }

  // Comprobamos que el usuario tenga el rol admin
  if (req.user.role !== "admin") {
    throw new HttpError(403, "No tienes permisos para realizar esta acción");
  }

  // Si es administrador, permitimos continuar
  next();
};