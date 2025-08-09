const express = require("express");
const router = express.Router();
const tareaController = require("../controllers/tareaController");

// 🧱 RUTAS CRUD BÁSICO
router.post("/", tareaController.crearTarea); // Crear una tarea
router.get("/", tareaController.obtenerTareas); // Obtener todas las tareas
router.get("/:id", tareaController.obtenerTareaPorId); // Obtener una tarea por ID
router.put("/:id", tareaController.actualizarTarea); // Actualizar una tarea
router.delete("/:id", tareaController.eliminarTarea); // Eliminar una tarea

// 🚀 ENDPOINTS DE NEGOCIO
router.put("/:id/completar", tareaController.marcarComoCompletada); // Marcar como completada
router.get("/prioridad/:nivel", tareaController.obtenerPorPrioridad); // Filtrar por prioridad
router.get("/proximas-vencer/:dias", tareaController.tareasProximasVencer); // Próximas a vencer

module.exports = router;
