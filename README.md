Trabajo integrador - Polo Tecnológico

✍️ Proyecto Entrega del trabajo integrador: Gestor de Tareas - Node.js

Este proyecto consiste en una API RESTful desarrollada con Node.js, Express y MongoDB para gestionar tareas. Incluye un modelo completo, operaciones CRUD básicas y tres endpoints de negocio.

💡 Tecnologías utilizadas

Node.js

Express.js

Mongoose (MongoDB ODM)

MongoDB (local con Compass)

Thunder Client (para pruebas)

📅 Modelo de Tarea (Tarea.js)
{
titulo: String (requerido),
descripcion: String,
fechaLimite: Date,
completada: Boolean (default: false),
prioridad: String ("alta", "media", "baja"),
etiquetas: [String]
}

⚖️ Endpoints CRUD:

POST /tareas Crear una nueva tarea

GET /tareas Obtener todas las tareas

GET /tareas/:id Obtener una tarea por su ID

PUT /tareas/:id Actualizar una tarea

DELETE /tareas/:id Eliminar una tarea

🚀 Endpoints de negocio:

- Endpoints de negocio
  - **Marcar tarea como completada**:
    - **Endpoint**: `PUT /tareas/:id/completar`
    - Actualiza el estado de una tarea específica para marcarla como completada.
  - **Obtener tareas por prioridad**:
    - **Endpoint**: `GET /tareas/prioridad/:nivel`
    - Filtra las tareas según su nivel de prioridad (alta, media, baja).
  - **Obtener tareas próximas a vencer**:
    - **Endpoint**: `GET /tareas/proximas-vencer/:dias`
    - Devuelve todas las tareas que vencerán en los próximos X días.

📅 Thunder client:

Se dejan Collection_Endpoint de Negocio + colletion_Gestor de Tareas, de los Enpoint basicos y de negocio que se piden en el trabajo para que se puedan importar y realizar las tareas mencionadas.

✍️Autor:Diego Oviedo
