// Carga las variables del archivo .env
import "dotenv/config";

// Importa la aplicación Express
import app from "./app.js";

// Importa la función que establece la conexión con mongodb
import connectDB from "./config/db.js";

//Obtiene el puerto de las variables de entorno, si no está definido utiliza el puerto 3000
const PORT = process.env.APP_PORT || 3000;

//Establece la conexión a MongoDB y espera a que termine.
await connectDB(); 

// Inicia el servidor express
app.listen(PORT, () => {
    console.log(`SpotMap API running on port ${PORT}`);
}); 


