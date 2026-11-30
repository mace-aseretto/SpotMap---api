 import User from "../models/user.model.js";

 // Crea un nuevo usuario
export const createUser = async (userData) => {
  return await User.create(userData);
};


// Busca un usuario por email incluyendo su contraseña
export const findByEmailWithPassword = async (email) => {
  return await User.findOne({ email }).select("+password");
};

// Busca un usuario por su ID
export const findById = async (id) => {
  return await User.findById(id);
};

// Obtiene todos los usuarios registrados en MongoDB
export const getAllUsers = async () => {
  return await User.find();
};