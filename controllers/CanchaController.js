import Cancha from '../models/CanchaModel.js';

const newCancha = async (req, res) => {
    try {
        const { nombre, tipo, capacidad, disponible } = req.body;
        const cancha = new Cancha({ nombre, tipo, capacidad, disponible });
        const data = await cancha.save();
        res.status(201).json({ msg: "ok", data });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al crear la cancha", data: {}});
    }
}

const listCanchas = async (req, res) => {
    try {
        const canchas = await Cancha.find();
        res.status(200).json({ msg: "Ok", data: canchas});
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al obtener las canchas", data: []});
    }
}

const getCanchaById = async (req, res) => {
    try {
        const id = req.params.id;
        const cancha = await Cancha.findById(id);
        if (cancha) {
            res.status(200).json({ msg: "Ok", data: cancha });
        } else {
            res.status(404).json({ msg: 'Cancha no encontrada', data: {} });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al obtener la cancha", data: {}});
    }
}

const deleteCanchaById = async (req, res) => {
    try {
        const id = req.params.id;
        const cancha = await Cancha.findByIdAndDelete(id);
        if (cancha) {
            res.status(200).json({ msg: 'Cancha Eliminada', data: cancha });
        } else {
            res.status(404).json({ msg: 'Cancha no encontrada', data: {} });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al eliminar la cancha", data: {}});
    }
}

const updateCanchaById = async (req, res) => {
    try {
        const id = req.params.id;
        const body = req.body;
        const cancha = await Cancha.findByIdAndUpdate(id, body);
        if (cancha) {
            res.status(200).json({ msg: 'Cancha Actualizada', data: cancha });
        } else {
            res.status(404).json({ msg: 'Cancha no encontrada', data: {} });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al actualizar la cancha", data: {}});
    }
}

export { newCancha, listCanchas, getCanchaById, deleteCanchaById, updateCanchaById };
