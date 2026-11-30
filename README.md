# SpotMap API

API REST desarrollada con Node.js, Express y MongoDB para gestionar spots de skate y sus reseñas.

Este proyecto permite a los usuarios registrarse, iniciar sesión, consultar spots, crear nuevos lugares y publicar valoraciones. También incluye un sistema de autenticación mediante JWT y autorización basada en roles y propiedad de los recursos.

## 1. Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express:** framework para desarrollar la API REST.
- **MongoDB:** base de datos NoSQL.
- **Mongoose:** modelado, validación y gestión de documentos de MongoDB.
- **bcrypt:** cifrado unidireccional mediante hash de contraseñas.
- **jsonwebtoken:** generación y verificación de tokens JWT.
- **Docker y Docker Compose:** ejecución de la aplicación y la base de datos mediante contenedores.
- **Jest:** pruebas automatizadas.
- **Postman:** pruebas y documentación de los endpoints.

## 2. Funcionalidades

### Usuarios

- Registro de nuevos usuarios.
- Inicio de sesión mediante email y contraseña.
- Almacenamiento seguro de contraseñas utilizando bcrypt.
- Generación de tokens JWT.
- Roles de usuario (`user` y `admin`).
- Consulta de usuarios restringida a administradores.

### Spots

- Consultar todos los spots.
- Consultar un spot por su identificador.
- Crear nuevos spots.
- Modificar spots existentes.
- Eliminar spots.
- Comprobación de permisos de propietario o administrador.

### Reseñas

- Consultar las reseñas de un spot.
- Crear reseñas con valoraciones del 1 al 5.
- Modificar reseñas.
- Eliminar reseñas.
- Comprobación de permisos de autor o administrador.

## 3. Estructura del proyecto

```text
SpotMap---api/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── user.controller.js
│   │   ├── spot.controller.js
│   │   └── review.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── error.middleware.js
│   ├── models/
│   │   ├── user.model.js
│   │   ├── spot.model.js
│   │   └── review.model.js
│   ├── repositories/
│   │   ├── user.repository.js
│   │   ├── spot.repository.js
│   │   └── review.repository.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── user.routes.js
│   │   ├── spot.routes.js
│   │   ├── review.routes.js
│   │   └── router.js
│   ├── utils/
│   │   ├── HttpError.js
│   │   └── permissions.js
│   ├── app.js
│   └── index.js
├── tests/
│   └── permissions.test.js
├── postman/
├── Dockerfile
├── compose.yaml
├── .env.example
├── package.json
└── README.md
```

La aplicación utiliza una arquitectura organizada en modelos, repositorios, controladores, rutas y middlewares.

## 4. Instalación y ejecución

### Requisitos

- Node.js 24.
- npm.
- Docker y Docker Compose.

### Clonar el repositorio

```bash
git clone https://github.com/mace-aseretto/SpotMap---api.git
cd SpotMap---api
```

### Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=3000
MONGO_URI=mongodb://mongodb:27017/spotmap
JWT_SECRET=tu_clave_secreta_segura
```

La variable `JWT_SECRET` debe contener una clave secreta segura.

El archivo `.env` no debe subirse a GitHub.

### Ejecutar con Docker

```bash
docker compose up --build
```

Docker Compose inicia los servicios necesarios para ejecutar la API y MongoDB.

Una vez iniciados, la aplicación estará disponible en:

```text
http://localhost:3000
```

Para comprobar que funciona:

```http
GET http://localhost:3000/api/health
```

### Detener los contenedores

```bash
docker compose down
```

## 5. Endpoints de la API

### Autenticación

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| POST | `/api/auth/register` | Registrar usuario | Público |
| POST | `/api/auth/login` | Iniciar sesión | Público |

### Usuarios

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/admin/users` | Consultar usuarios | Administrador |

### Spots

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/spots` | Obtener todos los spots | Público |
| GET | `/api/spots/:id` | Obtener spot por ID | Público |
| POST | `/api/spots` | Crear spot | Autenticado |
| PATCH | `/api/spots/:id` | Actualizar spot | Propietario o administrador |
| DELETE | `/api/spots/:id` | Eliminar spot | Propietario o administrador |

### Reseñas

| Método | Endpoint | Descripción | Acceso |
|---|---|---|---|
| GET | `/api/spots/:spotId/reviews` | Consultar reseñas | Público |
| POST | `/api/spots/:spotId/reviews` | Crear reseña | Autenticado |
| PATCH | `/api/spots/:spotId/reviews/:id` | Modificar reseña | Autor o administrador |
| DELETE | `/api/spots/:spotId/reviews/:id` | Eliminar reseña | Autor o administrador |

## 6. Ejemplos de peticiones

### Registrar usuario

**POST** `/api/auth/register`

```json
{
  "username": "usuario",
  "email": "usuario@example.com",
  "password": "Ejemplo1234",
  "passwordRepeat": "Ejemplo1234"
}
```

### Iniciar sesión

**POST** `/api/auth/login`

```json
{
  "email": "usuario@example.com",
  "password": "Ejemplo1234"
}
```

Si las credenciales son correctas, la API devuelve un JWT y los datos del usuario.

### Crear un spot

**POST** `/api/spots`

```json
{
  "name": "La Kantera",
  "description": "Skatepark situado junto a la playa de Arrigunaga.",
  "location": "Getxo, Bizkaia",
  "category": "skatepark"
}
```

### Crear una reseña

**POST** `/api/spots/:spotId/reviews`

```json
{
  "rating": 5,
  "comment": "Muy buen skatepark, especialmente sus bowls."
}
```

## 7. Autenticación y autorización

La API utiliza tokens JWT para identificar a los usuarios.

Al iniciar sesión correctamente, el servidor genera un token que el cliente debe enviar en las peticiones protegidas.

Formato de la cabecera:

```http
Authorization: Bearer <token>
```

El middleware `isAuthenticated` verifica el JWT e identifica al usuario.

La autorización se basa en los siguientes criterios:

- **Usuario normal:** puede crear spots y reseñas, y modificar o eliminar sus propios recursos.
- **Administrador:** puede gestionar los recursos de cualquier usuario.
- **Usuario no autenticado:** puede consultar los endpoints públicos, pero no realizar operaciones protegidas.

Las contraseñas se almacenan mediante hashes generados con bcrypt y no se devuelven en las respuestas JSON.

## 8. Gestión de errores

La API utiliza un middleware centralizado para gestionar los errores.

| Código HTTP | Significado |
|---|---|
| `200 OK` | Operación realizada correctamente |
| `201 Created` | Recurso creado |
| `400 Bad Request` | Datos o identificador inválidos |
| `401 Unauthorized` | Autenticación ausente o incorrecta |
| `403 Forbidden` | Usuario sin permisos |
| `404 Not Found` | Recurso o ruta inexistente |
| `409 Conflict` | Conflicto con un valor único |
| `500 Internal Server Error` | Error interno del servidor |

## 9. Pruebas automatizadas

El proyecto utiliza Jest para realizar pruebas independientes de MongoDB.

Para ejecutar las pruebas:

```bash
npm test
```

Se han implementado cuatro pruebas de autorización:

1. El propietario puede gestionar su recurso.
2. Otro usuario no puede gestionar recursos ajenos.
3. Un administrador puede gestionar recursos de otros usuarios.
4. La comprobación de permisos funciona con identificadores `ObjectId` y cadenas de texto.

Las cuatro pruebas se han ejecutado correctamente.

## 10. Postman

El proyecto incluye peticiones de Postman para probar los endpoints de autenticación, usuarios, spots y reseñas.

Las peticiones se encuentran en la carpeta:

```text
postman/
```

Se utilizan para comprobar los métodos HTTP, los cuerpos JSON, las respuestas del servidor y el acceso a rutas protegidas mediante JWT.
