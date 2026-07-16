import Habitacion from "../models/habitacion.schema.js";

export default class MongoRepository {
    async createHabitacion(nombre, plazasDisponibles) {
        await Habitacion.create({ nombre, plazasDisponibles });
    }

    async getAllHabitaciones() {
        return await Habitacion.find();
    }

    async getHabitacionById(id) {
        const habitacion = await Habitacion.findById(id);
        if (!habitacion) {
            throw new Error("Habitación no encontrada");
        }
        return habitacion;
    }

    async updateHabitacion(id, nombre, plazasDisponibles) {
        const habitacion = await Habitacion.findById(id);
        if (!habitacion) {
            throw new Error("Habitación no encontrada");
        }
        habitacion.nombre = nombre;
        if (
            (plazasDisponibles === habitacion.plazasDisponibles) ||
            (plazasDisponibles === (habitacion.plazasDisponibles + 1))
        ) {
            habitacion.plazasDisponibles = plazasDisponibles;
        } else {
            throw new Error("Las plazas solo se pueden incrementar de a una");
        }
        return await habitacion.save();
    }

    async deleteHabitacion(id) {
        const habitacion = await Habitacion.findById(id);
        if (!habitacion) {
            throw new Error("Habitación no encontrada");
        }
        return await habitacion.deleteOne();
    }
}