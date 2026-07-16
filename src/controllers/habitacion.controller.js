import {
    createHabitacionService,
    getAllHabitacionesService,
    getHabitacionByIdService,
    updateHabitacionService,
    deleteHabitacionService 
} from "../services/habitacion.service.js";

const createHabitacionController = async (req, res) => {
    try {
        const { nombre, plazasDisponibles } = req.body;
        if (!nombre || !plazasDisponibles) {
            return res.status(400).json({ error: "Faltan datos obligatorios" });
        }
        const newHabitacion = await createHabitacionService(nombre, plazasDisponibles);
        res.status(201).json({message: "Habitación creada exitosamente", habitacion: newHabitacion});
    } catch (error) {
        res.status(500).json({ error: "Error al crear la habitación" });
    }
}

const getAllHabitacionesController = async (req, res) => {
    try {
        const habitaciones = await getAllHabitacionesService();
        res.status(200).json(habitaciones);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener las habitaciones" });
    }
}

const getHabitacionByIdController = async (req, res) => {
    try {
        const { id } = req.params;
        const habitacion = await getHabitacionByIdService(id);
        if (!habitacion) {
            return res.status(404).json({ error: "Habitación no encontrada" });
        }
        res.status(200).json(habitacion);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener la habitación" });
    }
}

const updateHabitacionController = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, plazasDisponibles } = req.body;
        const updatedHabitacion = await updateHabitacionService(id, nombre, plazasDisponibles);
        if (!updatedHabitacion) {
            return res.status(404).json({ error: "Habitación no encontrada" });
        }
        res.status(200).json({message: "Habitación actualizada exitosamente", habitacion: updatedHabitacion});
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar la habitación" });
    }
}

const deleteHabitacionController = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedHabitacion = await deleteHabitacionService(id);
        if (!deletedHabitacion) {
            return res.status(404).json({ error: "Habitación no encontrada" });
        }
        res.status(200).json({message: "Habitación eliminada exitosamente", habitacion: deletedHabitacion});
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar la habitación" });
    }
}   

export {
    createHabitacionController,
    getAllHabitacionesController,
    getHabitacionByIdController,
    updateHabitacionController,
    deleteHabitacionController
}   