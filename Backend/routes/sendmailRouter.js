import express from 'express';
import { sendOtp } from '../controller/sentEmailController.js';
const router= express.Router();

router.post('/sendotp',sendOtp);
export default router;