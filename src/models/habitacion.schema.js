import mongoose from "mongoose";
const {Schema} = mongoose;

const habitacionSchema = new Schema({
    // ID se genera automáticamente por MongoDB como _id
    nombre:{
        type: String,
        required: true,
        unique: true
    },
    
    plazasDisponibles:{
        type: Number,
        required: true,
        min: 0,
         validate: {
            validator: Number.isInteger,
            message: "Tiene que ser un número entero"
        }
    },

    fechaAlta: {
    type: Date,
    default: Date.now
    }
});

const Habitacion = mongoose.model("Habitacion", habitacionSchema);

export default Habitacion;