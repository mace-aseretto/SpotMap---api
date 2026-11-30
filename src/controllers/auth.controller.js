import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { HttpError } from "../utils/HttpError.js";

import {
  createUser,
   findByEmailWithPassword
} from "../repositories/user.repository.js";


// Registro de usuarios

const register = async (req, res) => {

    // 1. Obtenemos los datos enviados en el body de la petición

    const { username, email, password, passwordRepeat } = req.body;


  // 2. Comprobamos que la contraseña sea un string y tenga al menos 8 caracteres
  // Comprobamos la contraseña antes de convertirla en un hash, ya que Mongoose no tendrá acceso a la contraseña original.
  if (typeof password !== "string" || password.length < 8) {
    throw new HttpError(400, "La contraseña debe tener al menos 8 caracteres");
  }

  // 3. Comprobamos que ambas contraseñas coincidan
  if (password !== passwordRepeat) {
    throw new HttpError(400, "Las contraseñas no coinciden");
  }

  // 4. Generamos el hash de la contraseña con bcrypt
const  hashedPassword = await bcrypt.hash(password, 10);


 // 5. Guardamos el nuevo usuario en MongoDB mediante el repositorio
  // Nunca guardamos la contraseña original, únicamente su hash
  // Asignamos siempre el rol "user", aunque el cliente envíe "admin"

  const user = await createUser({
    username,
    email,
    password: hashedPassword,
    role: "user"
  });


    // 6. Devolvemos una respuesta HTTP 201 (Created)
  // El método toJSON del modelo elimina el campo password
  res.status(201).json({ data: user });

};



//Inicio de sesión

const login = async (req, res) => {


  // 1. Obtenemos el email y la contraseña enviados en la petición
  const { email, password } = req.body;


  // 2. Comprobamos que ambos datos sean strings
  if (typeof email !== "string" || typeof password !== "string") {
    throw new HttpError(400, "El email y la contraseña son obligatorios");
  }

  // 3. Buscamos al usuario en MongoDB mediante su email
  // Incluimos el hash de la contraseña para poder comprobarla
  const user = await findByEmailWithPassword(email.trim().toLowerCase());


    // 4. Comprobamos que el usuario exista y que la contraseña sea correcta
  // bcrypt.compare() compara la contraseña introducida con el hash almacenado
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new HttpError(401, "Credenciales incorrectas");
  }

  // 5. Preparamos los datos que incluiremos en el JWT
  const payload = {
    _id: user._id.toString(),
    role: user.role,
    username: user.username
  };

// 6. Generamos y firmamos el token JWT
  // Utilizamos nuestra clave secreta y establecemos una duración de 24 horas
  const token = jwt.sign(
    payload,
    process.env.JWT_SECRET,
    { expiresIn: "24h" }
  );
  // 7. Devolvemos una respuesta HTTP 200 (OK)
  // Enviamos el JWT y los datos públicos del usuario
  res.json({ data: { token, user } });

};



// Exportamos ambas funciones para utilizarlas desde auth.routes.js
export default { register, login };