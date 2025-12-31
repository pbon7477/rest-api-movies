REST API Movies
Descripción

API REST para gestionar películas con conexión a base de datos.

Ruta pública para probar la API: 
https://rest-api-movies-x4dt.onrender.com/movies

✨ ¿Qué hace este proyecto?
Proporciona endpoints para listar, obtener, crear, actualizar y eliminar películas. Es ideal para pruebas, demostraciones o como base para un proyecto más grande.

🛠️ Tecnologías
Node.js
Express (u otro framework web según el proyecto)
Base de datos (configurada en el proyecto)
Dependencias definidas en package.json
🚀 Endpoints principales
GET /movies — Lista todas las películas (ruta de prueba pública: https://rest-api-movies-x4dt.onrender.com/movies)
GET /movies/:id — Obtiene una película por su id
POST /movies — Crea una nueva película
PUT /movies/:id — Actualiza una película existente
DELETE /movies/:id — Elimina una película
🧪 Ejemplos de uso
Listar todas las películas (curl):

curl -X GET "https://rest-api-movies-x4dt.onrender.com/movies"

Obtener una película por id:

curl -X GET "https://rest-api-movies-x4dt.onrender.com/movies/<id>"

Crear una película (ejemplo de body JSON):

curl -X POST "https://rest-api-movies-x4dt.onrender.com/movies"
-H "Content-Type: application/json"
-d '{ "title": "Nombre de la película", "director": "Director", "year": 2024, "genre": "Género" }'

Actualizar una película:

curl -X PUT "https://rest-api-movies-x4dt.onrender.com/movies/<id>"
-H "Content-Type: application/json"
-d '{ "title": "Nuevo título", "director": "Nuevo director" }'

Eliminar una película:

curl -X DELETE "https://rest-api-movies-x4dt.onrender.com/movies/<id>"

⚙️ Variables de entorno
Asegúrate de configurar (ejemplo):

DB_HOST
DB_USER
DB_PASSWORD
DB_NAME
PORT (opcional; por defecto 3000)
(Revisa .env.example o la configuración del proyecto para detalles exactos.)

🧩 Instalación y ejecución (local)
Clona el repositorio
git clone https://github.com/pbon7477/rest-api-movies.git

Entra en la carpeta:
cd rest-api-movies

Instala dependencias:
npm install

Configura .env con los datos de la base de datos

Ejecuta la aplicación:

npm start

o para desarrollo:

npm run dev

✅ Pruebas
Si el proyecto incluye pruebas, ejecútalas con:

npm test



