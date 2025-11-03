// routes/contact.js
import express from 'express';
import { contactUs } from '../controller/contactController.js';

const router = express.Router();

router.post('/contact', contactUs);

export default router;
