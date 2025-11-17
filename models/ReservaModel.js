import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const esquema = new Schema({
    usuario: {
        type: Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    },
    cancha: {
        type: Schema.Types.ObjectId,
        ref: "Cancha",
        required: true
    },
    fecha: String,
    hora: String,
    duracion: Number
});

const Reserva = mongoose.model('Reserva', esquema);
export default Reserva;
