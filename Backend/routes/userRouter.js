import express from 'express';
import registerUser, { loginUser, updateUser } from '../controller/usercontroller.js';
const router= express.Router();
router.post('/register', registerUser);
router.post('/login',loginUser);
router.put('/update/:id', updateUser);

export default router;