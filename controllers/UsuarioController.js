import Usuario from '../models/UsuarioModel.js'
import bcrypt from 'bcrypt'
import dotenv from 'dotenv';
import jsonwebtoken from 'jsonwebtoken';

dotenv.config();
const SECRET_KEY = process.env.SECRET_KEY;

const newUsuario = async( req, res ) =>{
    try {
        const { nombre, email, password, foto} = req.body;
        
        if( !nombre || !email || !password){
            return res.status(400).json({ msg:"Faltan campos obligatorios"});
        }
        // Verificar que el email no exista
        const usuario = await Usuario.findOne( { email: email }  );
        if( usuario) {
            return res.status(400).json({ msg:"Ya tenemos una cuenta con este email"});
        }
       
        const passwordHash = await bcrypt.hash(password, 5);

        const nuevoUsuario = new Usuario({ nombre, email, password: passwordHash, foto});
        const data = await nuevoUsuario.save();
        res.status(201).json({ msg:"ok", data});
    } catch (error) {
        res.status(500).json({ msg:"No se pudo guardar el usuario"});
        console.error( error);
    }
}

const listUsuarios = async (req, res) =>{
    try {
        const usuarios = await Usuario.find();
        res.status(200).json({ msg: "Ok", data: usuarios});
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al obtener los usuarios", data: []});
    }
}

const getUsuarioById = async (req, res) => {
    try {
        const id = req.params.id;
        const usuario = await Usuario.findById(id);
        if( usuario){
            res.status(200).json({ msg: "Ok", data: usuario});
        } else {
            res.status(404).json({ msg: 'Usuario no encontrado', data: {}});
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al obtener el usuario", data: {}});
    }
}

const deleteUsuarioById = async( req, res) =>{
    try {
        const id = req.params.id;
        const usuario = await Usuario.findByIdAndDelete(id);
        if ( usuario ){
            res.status(200).json({ msg:'Usuario Eliminado', data: usuario});
        } else {
            res.status(404).json({ msg:'Usuario no encontrado', data: {}});
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al eliminar el usuario", data: {}});
    }
}

const updateUsuarioById = async( req, res) =>{
    try {
        const id = req.params.id;
        const body = req.body;

        const usuario = await Usuario.findByIdAndUpdate(id, body);
        if ( usuario ){
            res.status(200).json({ msg:'Usuario Actualizado', data: usuario});
        } else {
            res.status(404).json({ msg:'Usuario no encontrado', data: {}});
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al actualizar el usuario", data: {}});
    }
}

const auth = async(req, res) => {
    try {
        const { email, password } = req.body;
        const usuario = await Usuario.findOne({ email: email});
        if( !usuario){
            return res.status(404).json({ msg: "Email invalido" });
        }

        const esValido = await bcrypt.compare( password, usuario.password );
        
        if( !esValido){
            return res.status(404).json({ msg: 'Contraseña Invalida'});
        }
        
        const data = {
            id: usuario._id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol
        };

        const jwt = jsonwebtoken.sign( data, SECRET_KEY, { expiresIn: '1h'});
        
        res.status(200).json({ msg: 'Ok', jwt: jwt});
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error en la autenticación", data: {}});
    }
}

export { 
    newUsuario, listUsuarios, 
    getUsuarioById, deleteUsuarioById, updateUsuarioById, auth 
};

