import usuarioRouter from './UsuarioRouter.js';
import canchaRouter from './CanchaRouter.js';
import reservaRouter from './ReservaRouter.js';

const routerAPI = (app) =>{
    app.use('/api/usuario', usuarioRouter);
    app.use('/api/cancha', canchaRouter);
    app.use('/api/reserva', reservaRouter);
}
export default routerAPI;