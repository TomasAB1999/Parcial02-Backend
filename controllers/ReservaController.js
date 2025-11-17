import Reserva from '../models/ReservaModel.js';

const newReserva = async (req, res) => {
    try {
        const { cancha, fecha, hora, duracion, usuario } = req.body;
        
        if( !cancha || !fecha || !hora || !duracion ) {
            return res.status(400).json({ msg: "Faltan campos obligatorios"});
        }

        // Si es admin y viene un usuario en el body, usar ese. Sino usar el del token
        const usuarioId = (req.user.rol === 'admin' && usuario) ? usuario : req.user._id;
        const usuarioObj = { _id: usuarioId };
        
        const reserva = new Reserva({ usuario: usuarioObj, cancha, fecha, hora, duracion });
        const data = await reserva.save();
        res.status(201).json({ msg: "ok", data });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al crear la reserva", data: {}});
    }
}

const listReservas = async (req, res) => {
    try {
        const { _id, rol } = req.user;
      
        const filter = rol == 'admin' ? {} : { usuario: _id };
        const reservas = await Reserva.find( filter )
            .populate('usuario', 'nombre email')
            .populate('cancha', 'nombre tipo capacidad');
        res.status(200).json({ msg: "Ok", data: reservas});
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al obtener las reservas", data: []});
    }
}

const getReservaById = async (req, res) => {
    try {
        const _id = req.params.id; 
        const rol = req.user.rol;
        const idUser = req.user._id;
        
        const filter = rol == 'admin' ? { _id} : { _id, usuario: idUser };
        const reserva = await Reserva.findOne( filter )
            .populate('usuario', 'nombre email')
            .populate('cancha', 'nombre tipo capacidad');
        if( reserva) {
            res.status(200).json({ msg: "Ok", data: reserva});
        } else {
            res.status(404).json({ msg: 'Reserva no encontrada', data: {} });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al obtener la reserva", data: {}});
    }
}

const deleteReservaById = async (req, res) => {
    try {
        const _id = req.params.id;
        const rol = req.user.rol;
        const idUser = req.user._id;
        
        const filter = rol == 'admin' ? { _id} : { _id, usuario: idUser };
        const reserva = await Reserva.findOneAndDelete(filter);
        
        if (reserva) {
            res.status(200).json({ msg: 'Reserva Eliminada', data: reserva });
        } else {
            res.status(404).json({ msg: 'Reserva no encontrada', data: {} });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al eliminar la reserva", data: {}});
    }
}

const updateReservaById = async (req, res) => {
    try {
        const _id = req.params.id;
        const rol = req.user.rol;
        const idUser = req.user._id;
        const body = req.body;
        
        const filter = rol == 'admin' ? { _id} : { _id, usuario: idUser };
        const reserva = await Reserva.findOneAndUpdate(filter, body, { new: true });
        
        if (reserva) {
            res.status(200).json({ msg: 'Reserva Actualizada', data: reserva });
        } else {
            res.status(404).json({ msg: 'Reserva no encontrada', data: {} });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al actualizar la reserva", data: {}});
    }
}

export { newReserva, listReservas, getReservaById, deleteReservaById, updateReservaById };
