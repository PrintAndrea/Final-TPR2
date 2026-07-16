import {Router} from 'express';
import {
    createHabitacionController,
    getAllHabitacionesController,
    getHabitacionByIdController,
    updateHabitacionController,
    deleteHabitacionController
} from '../controllers/habitacion.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

// POST 
router.post('/habitaciones', createHabitacionController);
router.get('/habitaciones', getAllHabitacionesController);
router.get('/habitaciones/:id', getHabitacionByIdController);
router.put('/habitaciones/:id', authMiddleware, updateHabitacionController);
router.delete('/habitaciones/:id', authMiddleware, deleteHabitacionController);

export default router;