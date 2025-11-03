// routes/reservation.js
import express from 'express';
import { createReservation } from '../controller/reservetableController.js';;

const router = express.Router();

router.post('/reserve', createReservation);

export default router;
