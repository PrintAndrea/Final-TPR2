import repository from "../repositories/index.js";

export const createHabitacionService = (nombre, plazasDisponibles) =>
    repository.createHabitacion(nombre, plazasDisponibles);
export const getAllHabitacionesService = () => 
    repository.getAllHabitaciones();
export const getHabitacionByIdService = (id) =>
    repository.getHabitacionById(id);
export const updateHabitacionService = (id, nombre, plazasDisponibles) =>
    repository.updateHabitacion(id, nombre, plazasDisponibles);
export const deleteHabitacionService = (id) =>
    repository.deleteHabitacion(id);
