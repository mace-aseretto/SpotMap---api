# MEMORIA TÉCNICA DEL PROYECTO

## SpotMap API

**Proyecto individual de Backend**  

---

## 1. Introducción y descripción del proyecto

### 1.1. Descripción general

SpotMap API es una aplicación backend desarrollada para gestionar una base de datos de lugares destinados a la práctica del skate, conocidos como *spots*.

La aplicación permite que los usuarios puedan registrarse, iniciar sesión, consultar lugares existentes, añadir nuevos spots y publicar reseñas sobre ellos.

Cada spot contiene información descriptiva, como su nombre, ubicación y categoría. Las reseñas permiten valorar los lugares mediante una puntuación numérica y un comentario.

El proyecto está desarrollado como una **API REST**, por lo que proporciona sus funcionalidades mediante endpoints HTTP que pueden ser utilizados por diferentes clientes, como una aplicación web o Postman.

### 1.2. Objetivo del proyecto

El objetivo principal es desarrollar una API funcional que aplique los conceptos trabajados durante la formación de backend.

Los objetivos específicos son:

- Implementar un servidor utilizando Node.js y Express.
- Conectar la aplicación con una base de datos MongoDB.
- Organizar el código siguiendo una arquitectura por capas.
- Implementar operaciones CRUD sobre los recursos principales.
- Desarrollar un sistema de registro e inicio de sesión.
- Proteger las contraseñas mediante bcrypt.
- Utilizar JWT para autenticar las peticiones.
- Aplicar controles de autorización según los roles y la propiedad de los recursos.
- Gestionar los errores de forma centralizada.
- Ejecutar la aplicación mediante Docker Compose.
- Incorporar pruebas automatizadas.
- Documentar el funcionamiento de la API.

### 1.3. Alcance

SpotMap es un proyecto centrado en el backend. No incluye una interfaz gráfica propia para el usuario final.

La interacción con el sistema se realiza mediante peticiones HTTP, que durante el desarrollo se han probado utilizando Postman.

La API gestiona tres entidades principales: usuarios, spots y reseñas.

---

## 2. Tecnologías y herramientas utilizadas

### 2.1. JavaScript y Node.js

El proyecto está desarrollado con JavaScript y utiliza Node.js como entorno de ejecución.

Se emplea la sintaxis de módulos ES mediante `import` y `export`, configurada en `package.json` con:

`"type": "module"`

Node.js permite ejecutar el servidor y gestionar las peticiones recibidas por la API.

### 2.2. Express

Express es el framework utilizado para construir el servidor HTTP.

Se encarga de gestionar las rutas, conectar los middlewares y enviar las respuestas correspondientes a las peticiones.

La aplicación utiliza Express 5.

### 2.3. MongoDB

MongoDB es la base de datos NoSQL utilizada para almacenar la información.

Los datos se organizan en colecciones de documentos, que en este proyecto corresponden a usuarios, spots y reseñas.

Se ha elegido MongoDB por su integración con Node.js y por la posibilidad de trabajar con documentos mediante Mongoose.

### 2.4. Mongoose

Mongoose permite definir los esquemas de datos, aplicar validaciones y realizar operaciones sobre MongoDB.

En SpotMap se utiliza para definir los modelos `User`, `Spot` y `Review`, además de establecer las referencias entre documentos.

### 2.5. bcrypt y jsonwebtoken

La librería **bcrypt** se utiliza para generar hashes de las contraseñas antes de almacenarlas.

La librería **jsonwebtoken** permite generar y verificar los tokens JWT utilizados durante la autenticación.

### 2.6. Docker y Docker Compose

Docker permite ejecutar la aplicación y MongoDB en contenedores.

Docker Compose coordina ambos servicios y simplifica el arranque del entorno de desarrollo.

### 2.7. Jest

Jest es la herramienta utilizada para ejecutar las pruebas automatizadas.

En este proyecto se han desarrollado pruebas unitarias para comprobar la lógica de autorización.

### 2.8. Postman

Postman se ha utilizado para realizar peticiones a la API, comprobar las respuestas HTTP y verificar el funcionamiento de los endpoints.

Las peticiones se guardan en la carpeta `postman/` del proyecto.

### 2.9. Git y GitHub

Git se utiliza para el control de versiones del código.

GitHub permite almacenar el repositorio y facilitar su consulta y entrega.

---

## 3. Arquitectura y organización del proyecto

### 3.1. Arquitectura por capas

La API utiliza una estructura de carpetas que separa las responsabilidades de cada componente.

La organización principal es la siguiente:

```text
src/
├── config/
├── controllers/
├── middlewares/
├── models/
├── repositories/
├── routes/
├── services/
├── utils/
├── app.js
└── index.js
```

Esta organización facilita la lectura del código y permite modificar una parte del sistema sin concentrar toda la lógica en un único archivo.

### 3.2. Rutas

La carpeta `routes` contiene la definición de los endpoints.

Cada ruta relaciona un método HTTP y una dirección URL con el controlador encargado de procesar la petición.

También permite aplicar middlewares antes de ejecutar el controlador.

Por ejemplo, la creación de un spot requiere autenticación.

### 3.3. Controladores

Los controladores gestionan las peticiones HTTP.

Sus responsabilidades incluyen:

- Recibir los datos de la petición.
- Obtener parámetros de la URL.
- Comprobar la existencia de recursos.
- Validar los permisos necesarios.
- Llamar a las funciones de los repositorios.
- Enviar respuestas con el código HTTP correspondiente.

Se han desarrollado controladores para autenticación, usuarios, spots y reseñas.

### 3.4. Repositorios

Los repositorios contienen las operaciones relacionadas con la base de datos.

Permiten separar las consultas de MongoDB de la lógica HTTP de los controladores.

Entre sus operaciones se encuentran:

- Obtener documentos.
- Buscar documentos por identificador.
- Crear documentos.
- Guardar modificaciones.
- Eliminar documentos.

### 3.5. Modelos

Los modelos definen la estructura de los documentos almacenados en MongoDB.

Mongoose utiliza estos esquemas para aplicar las reglas de validación y gestionar las referencias.

### 3.6. Middlewares

Los middlewares son funciones que intervienen durante el procesamiento de una petición.

SpotMap incorpora middlewares para:

- Procesar los cuerpos JSON.
- Gestionar CORS.
- Comprobar la autenticación.
- Verificar el rol de administrador.
- Gestionar rutas inexistentes.
- Centralizar el tratamiento de errores.

### 3.7. Archivos principales

El archivo `index.js` se encarga de iniciar la aplicación y establecer la conexión necesaria con la base de datos.

El archivo `app.js` configura Express, sus middlewares y las rutas de la API.

Esta separación permite mantener diferenciada la configuración de la aplicación y el proceso de arranque del servidor.

---

## 4. Diseño de la base de datos

### 4.1. Modelo de datos

La base de datos utiliza tres colecciones principales:

**Users, Spots y Reviews.**

Las relaciones se establecen mediante identificadores `ObjectId` de MongoDB.

### 4.2. Usuarios

El modelo `User` representa a las personas registradas en la aplicación.

Contiene información como:

| Campo | Descripción |
|---|---|
| `username` | Nombre de usuario |
| `email` | Correo electrónico |
| `password` | Contraseña almacenada mediante hash |
| `role` | Rol del usuario: `user` o `admin` |

La contraseña no se almacena en texto plano.

Los usuarios registrados reciben el rol `user` por defecto.

### 4.3. Spots

El modelo `Spot` almacena la información de los lugares de skate.

| Campo | Descripción |
|---|---|
| `name` | Nombre del spot |
| `description` | Descripción del lugar |
| `location` | Ubicación |
| `category` | Categoría del spot |
| `createdBy` | Referencia al usuario creador |

Las categorías admitidas son:

- `street`
- `park`
- `skatepark`
- `other`

El campo `createdBy` permite identificar al propietario del recurso y controlar quién puede modificarlo o eliminarlo.

### 4.4. Reseñas

El modelo `Review` representa las valoraciones de los spots.

| Campo | Descripción |
|---|---|
| `spot` | Referencia al spot |
| `author` | Referencia al usuario autor |
| `rating` | Puntuación entre 1 y 5 |
| `comment` | Comentario |
| `createdAt` | Fecha de creación |
| `updatedAt` | Fecha de modificación |

La puntuación está limitada a valores comprendidos entre 1 y 5.

El comentario tiene restricciones de longitud definidas en el esquema.

### 4.5. Relaciones

Las principales relaciones son:

**Usuario → Spots:** un usuario puede crear varios spots. Cada spot almacena la referencia a su creador.

**Usuario → Reseñas:** un usuario puede escribir varias reseñas. Cada reseña almacena la referencia a su autor.

**Spot → Reseñas:** un spot puede recibir varias reseñas. Cada reseña contiene la referencia al spot al que pertenece.

Estas relaciones permiten realizar comprobaciones de autorización y recuperar las reseñas asociadas a un lugar.

---

## 5. Desarrollo de la API REST

### 5.1. Endpoints de autenticación

Se han desarrollado dos endpoints públicos:

| Método | Endpoint | Funcionalidad |
|---|---|---|
| POST | `/api/auth/register` | Registro de usuarios |
| POST | `/api/auth/login` | Inicio de sesión |

Durante el registro se reciben los datos del usuario y se genera el hash de su contraseña.

Durante el inicio de sesión se comprueban las credenciales y, si son correctas, se genera un token JWT.

### 5.2. Endpoints de usuarios

| Método | Endpoint | Funcionalidad |
|---|---|---|
| GET | `/api/admin/users` | Consultar los usuarios registrados |

Este endpoint está reservado a usuarios con rol `admin`.

### 5.3. Endpoints de spots

| Método | Endpoint | Funcionalidad |
|---|---|---|
| GET | `/api/spots` | Obtener todos los spots |
| GET | `/api/spots/:id` | Obtener un spot |
| POST | `/api/spots` | Crear un spot |
| PATCH | `/api/spots/:id` | Modificar un spot |
| DELETE | `/api/spots/:id` | Eliminar un spot |

Las operaciones de consulta son públicas.

La creación requiere autenticación y las operaciones de modificación y eliminación comprueban que el usuario sea propietario o administrador.

### 5.4. Endpoints de reseñas

| Método | Endpoint | Funcionalidad |
|---|---|---|
| GET | `/api/spots/:spotId/reviews` | Consultar reseñas |
| POST | `/api/spots/:spotId/reviews` | Crear reseña |
| PATCH | `/api/spots/:spotId/reviews/:id` | Modificar reseña |
| DELETE | `/api/spots/:spotId/reviews/:id` | Eliminar reseña |

Las rutas de reseñas están anidadas dentro de las rutas de spots.

Para acceder a los parámetros de la ruta principal se utiliza:

`Router({ mergeParams: true })`

Esto permite que los controladores de reseñas accedan al identificador `spotId`.

### 5.5. Operaciones CRUD

Los recursos principales de la aplicación implementan operaciones CRUD:

- **Create:** creación de documentos.
- **Read:** consulta de documentos.
- **Update:** modificación de documentos.
- **Delete:** eliminación de documentos.

Para actualizar un recurso se utiliza el método HTTP `PATCH`.

Los controladores limitan los campos que pueden modificarse, evitando que el cliente cambie libremente propiedades internas como el propietario de un spot.

---

## 6. Seguridad, autenticación y autorización

### 6.1. Protección de contraseñas

Las contraseñas se protegen mediante bcrypt.

Durante el registro, la contraseña se transforma en un hash antes de almacenarla en MongoDB.

Durante el inicio de sesión, bcrypt permite comparar la contraseña recibida con el hash almacenado.

Este procedimiento evita guardar las contraseñas originales en texto plano.

### 6.2. Autenticación mediante JWT

La API utiliza JSON Web Tokens para autenticar las peticiones.

Cuando un usuario inicia sesión correctamente, el servidor genera un JWT firmado utilizando una clave secreta.

El token tiene una duración de 24 horas.

Para acceder a un endpoint protegido, el cliente debe enviar el token mediante la cabecera:

```http
Authorization: Bearer <token>
```

El middleware `isAuthenticated` verifica la firma y validez del token, consulta el usuario correspondiente en MongoDB y lo incorpora a `req.user`.

### 6.3. Autorización por roles

La aplicación diferencia dos roles:

**Usuario (`user`):** puede crear spots y reseñas y gestionar los recursos que le pertenecen.

**Administrador (`admin`):** puede acceder a operaciones administrativas y gestionar recursos creados por otros usuarios.

El middleware `isAdmin` comprueba el rol antes de permitir el acceso a rutas restringidas.

### 6.4. Autorización por propiedad

Además del rol, SpotMap comprueba la propiedad de los recursos.

Para ello se utiliza la función `isOwnerOrAdmin`, que permite una operación cuando:

- El usuario autenticado es el propietario del recurso.
- El usuario autenticado tiene rol `admin`.

Esta comprobación se aplica a la modificación y eliminación de spots y reseñas.

### 6.5. Gestión de errores

La aplicación utiliza una clase `HttpError` y un middleware centralizado de errores.

Se gestionan situaciones como:

| Código | Situación |
|---|---|
| `400` | Datos inválidos |
| `401` | Usuario no autenticado |
| `403` | Permisos insuficientes |
| `404` | Recurso inexistente |
| `409` | Conflicto con un valor único |
| `500` | Error interno del servidor |

También se gestionan errores de validación de Mongoose, identificadores inválidos y cuerpos JSON mal formados.

El tratamiento centralizado permite mantener un comportamiento consistente en las respuestas de error.

---

## 7. Contenedorización y configuración

### 7.1. Dockerfile

El proyecto incluye un `Dockerfile` para construir la imagen de la aplicación Node.js.

El contenedor ejecuta el servidor utilizando las dependencias definidas en el proyecto.

### 7.2. Docker Compose

Docker Compose permite ejecutar los servicios necesarios.

Los servicios principales son:

**API:** ejecuta la aplicación Express.

**MongoDB:** almacena los documentos de la base de datos.

Ambos servicios se comunican mediante la red de Docker Compose.

### 7.3. Variables de entorno

La aplicación utiliza variables de entorno para separar los datos de configuración del código.

Entre ellas se encuentran:

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`

La clave utilizada para firmar los JWT debe mantenerse fuera del repositorio público.

### 7.4. Persistencia

MongoDB utiliza un volumen de Docker para conservar los datos entre reinicios de los contenedores.

Durante el desarrollo se comprobó la persistencia consultando los documentos directamente con `mongosh`.

### 7.5. Ejecución

La aplicación puede arrancarse mediante:

```bash
docker compose up --build
```

La API queda disponible en:

`http://localhost:3000`

Para detener los contenedores:

```bash
docker compose down
```

---

## 8. Pruebas y verificación del funcionamiento

### 8.1. Pruebas manuales con Postman

Se ha utilizado Postman para enviar peticiones HTTP a los distintos endpoints.

Se han probado operaciones de registro, inicio de sesión, consulta de usuarios, creación y gestión de spots y creación y gestión de reseñas.

Las peticiones se han guardado en la carpeta `postman/` del repositorio.

### 8.2. Pruebas de autenticación

Se ha comprobado el funcionamiento del inicio de sesión y la utilización del token JWT para acceder a las rutas protegidas.

### 8.3. Pruebas de autorización

Se ha probado la restricción de acceso a recursos ajenos.

En concreto, se comprobó que un usuario con rol `user` no pudiera modificar un spot creado por otro usuario.

El servidor respondió con el código HTTP:

`403 Forbidden`

Esto permite verificar el funcionamiento de los controles de propiedad.

### 8.4. Pruebas CRUD de spots

Se han comprobado las siguientes operaciones:

| Operación | Resultado |
|---|---|
| Consultar spots | `200 OK` |
| Crear spot | `201 Created` |
| Actualizar spot | `200 OK` |
| Eliminar spot | `200 OK` |

También se comprobó la existencia de documentos en MongoDB mediante `mongosh`.

### 8.5. Pruebas CRUD de reseñas

Se han comprobado las siguientes operaciones:

| Operación | Resultado |
|---|---|
| Crear reseña | `201 Created` |
| Consultar reseñas | `200 OK` |
| Actualizar reseña | `200 OK` |
| Eliminar reseña | `200 OK` |

Después de eliminar una reseña se volvió a consultar el endpoint correspondiente, comprobando que devolvía una lista vacía.

### 8.6. Pruebas automatizadas con Jest

El proyecto incluye cuatro pruebas automatizadas sobre la función `isOwnerOrAdmin`.

Las pruebas comprueban:

1. Que el propietario tenga permisos.
2. Que otro usuario no tenga permisos sobre recursos ajenos.
3. Que un administrador tenga permisos.
4. Que la comparación funcione con identificadores representados como cadenas de texto.

Las pruebas se ejecutan mediante:

```bash
npm test
```

El resultado obtenido fue:

```text
Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
```

Estas pruebas comprueban específicamente la lógica de autorización; no constituyen una cobertura automatizada de todos los endpoints.

---

## 9. Conclusiones y posibles mejoras

### 9.1. Resultados obtenidos

El desarrollo de SpotMap API ha permitido aplicar los principales conocimientos adquiridos durante la formación de backend.

Se ha implementado una API REST con operaciones CRUD sobre distintos recursos, persistencia en MongoDB, autenticación mediante JWT y autorización por roles y propiedad.

También se ha trabajado en la organización del proyecto mediante una arquitectura por capas, la gestión centralizada de errores, la utilización de Docker Compose y la realización de pruebas.

Las comprobaciones realizadas con Postman y Jest permiten verificar el funcionamiento de las principales funcionalidades implementadas.

### 9.2. Dificultades encontradas

Uno de los aspectos más importantes del desarrollo ha sido organizar correctamente las responsabilidades entre rutas, controladores, repositorios y modelos.

También ha sido necesario coordinar la autenticación con las operaciones protegidas para evitar que un usuario pudiera modificar recursos creados por otro.

Otro aspecto relevante ha sido la gestión de las referencias entre usuarios, spots y reseñas, especialmente al utilizar rutas anidadas y comprobar que las reseñas pertenecieran al spot indicado.

La utilización de Docker ha permitido trabajar con la aplicación y la base de datos en un entorno reproducible.

### 9.3. Posibles mejoras

Como futuras ampliaciones se podrían incorporar:

- Una interfaz web para consultar los spots.
- Un mapa interactivo con la ubicación de los lugares.
- Filtros por categoría o ubicación.
- Paginación de resultados.
- Subida de fotografías de los spots.
- Un sistema de favoritos.
- Pruebas automatizadas de integración para todos los endpoints.
- Validaciones adicionales y medidas de seguridad para un despliegue público.

Estas funcionalidades no forman parte de la implementación actual, pero podrían desarrollarse utilizando la arquitectura existente.

### 9.4. Conclusión final

SpotMap API constituye una base funcional para una aplicación destinada a compartir y valorar lugares de skate.

El proyecto demuestra la integración de Node.js, Express y MongoDB para desarrollar un servicio REST, incorporando mecanismos de autenticación, autorización, persistencia y pruebas.

Su estructura modular facilita el mantenimiento del código y permite plantear ampliaciones futuras.

---

**Repositorio del proyecto:**  
https://github.com/mace-aseretto/SpotMap---api