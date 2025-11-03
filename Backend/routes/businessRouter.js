import express from 'express';
import registerBusiness from '../controller/businessController.js'
const router = express.Router();
router.post('/registerB', registerBusiness);
export default router;