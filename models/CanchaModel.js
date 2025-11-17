import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const esquema = new Schema({
    nombre: String,
    tipo: String,
    capacidad: Number,
    disponible: Boolean
});

const Cancha = mongoose.model('Cancha', esquema);
export default Cancha;
