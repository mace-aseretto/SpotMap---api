// Importamos la función del repositorio que consulta los usuarios
import { getAllUsers } from "../repositories/user.repository.js";


// Controlador para obtener todos los usuarios
const getAll = async (req, res) => {

  // Consultamos los usuarios almacenados en MongoDB
  const users = await getAllUsers();

  // Devolvemos los usuarios en una respuesta HTTP 200
  res.status(200).json({ data: users });

};


// Exportamos el controlador para utilizarlo en las rutas
export default { getAll };