// Controlador de tareas
const Tarea = require("../models/Tarea");

// Crear tarea
exports.crearTarea = async (req, res) => {
  try {
    const nuevaTarea = new Tarea(req.body);
    const tareaGuardada = await nuevaTarea.save();
    res.status(201).send(tareaGuardada);
  } catch (error) {
    res.status(500).send({ mensaje: "Error al obtener las tareas", error });
  }
};

// Obtener todas las tareas
exports.obtenerTareas = async (req, res) => {
  try {
    const tareas = await Tarea.find();
    res.status(200).send(tareas);
  } catch (error) {
    res.status(500).send({ mensaje: "Error al crear la tarea", error });
  }
};

// Obtener tarea por ID
exports.obtenerTareaPorId = async (req, res) => {
  try {
    const tarea = await Tarea.findById(req.params.id);

    if (!tarea) {
      return res.status(404).send({ mensaje: "Tarea no encontrada" });
    }
    res.status(200).send(tarea);
  } catch (error) {
    res.status(500).send({ mensaje: "Error al obtener la tarea", error });
  }
};

// Actualizar tarea
exports.actualizarTarea = async (req, res) => {
  try {
    const tareaActualizada = await Tarea.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!tareaActualizada) {
      return res
        .status(404)
        .send({ mensaje: "Tarea no encontrada para actualizar" });
    }
    res.status(200).send(tareaActualizada);
  } catch (error) {
    res.status(500).send({ mensaje: "Error al actualizar la tarea", error });
  }
};

// Eliminar tarea
exports.eliminarTarea = async (req, res) => {
  try {
    const tareaEliminada = await Tarea.findByIdAndDelete(req.params.id);

    if (!tareaEliminada) {
      return res
        .status(404)
        .send({ mensaje: "Tarea no encontrada para eliminar" });
    }
    res.status(200).send({ mensaje: "Tarea eliminada correctamente" });
  } catch (error) {
    res.status(500).send({ mensaje: "Error al eliminar la tarea", error });
  }
};

// Marcar tarea como completada

exports.marcarComoCompletada = async (req, res) => {
  try {
    const tarea = await Tarea.findById(req.params.id);
    if (!tarea) {
      return res.status(404).send({ mensaje: "Tarea no encontrada" });
    }

    tarea.completada = true;
    await tarea.save();

    res.status(200).send({ mensaje: "Tarea marcada como completada", tarea });
  } catch (error) {
    res.status(500).send({ mensaje: "Error al completar la tarea", error });
  }
};

// Obtener tareas por prioridad

exports.obtenerPorPrioridad = async (req, res) => {
  try {
    const { nivel } = req.params;
    const tareas = await Tarea.find({ prioridad: nivel });

    res.status(200).send(tareas);
  } catch (error) {
    res
      .status(500)
      .send({ mensaje: "Error al filtrar tareas por prioridad", error });
  }
};

// Obtener tareas que vencen en los próximos X días

exports.tareasProximasVencer = async (req, res) => {
  try {
    const dias = parseInt(req.params.dias);

    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0); // Inicio del día

    const limite = new Date();
    limite.setDate(hoy.getDate() + dias);
    limite.setHours(23, 59, 59, 999); // Fin del día

    const tareas = await Tarea.find({
      fechaLimite: { $gte: hoy, $lte: limite },
    });

    res.status(200).send(tareas);
  } catch (error) {
    res.status(500).send({
      mensaje: "Error al obtener tareas próximas a vencer",
      error,
    });
  }
};
