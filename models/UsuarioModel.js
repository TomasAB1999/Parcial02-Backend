import mongoose  from 'mongoose';
const Schema = mongoose.Schema;
const usuarioSchema = new Schema({
    nombre: {
        required: true,
        type: String,
        min: [3, 'El nombre debe ser de al menos tres caracteres']
    },
    email:{
        type: String,
        required: true,
        unique: [true, 'El email ya existe']
    },
    password: {
        type: String,
        required: true
    },
    rol: {
        type: String,
        enum: ['admin', 'cliente'],
        default: 'cliente'
    },
    foto: {
        type: String,
    }
});
//   
const Usuario = mongoose.model('Usuario', usuarioSchema);

export default Usuario;

