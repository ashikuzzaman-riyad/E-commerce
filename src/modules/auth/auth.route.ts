import express from 'express';
import { AuthController } from './auth.controller';
import validateRequest from '../../middlewares/validateRequest';
import { AuthValidation } from './auth.validation';
import { auth } from '../../middlewares/auth.middleware';


const router = express.Router();

router.post(
  '/register',
  validateRequest(AuthValidation.register),
  AuthController.register
);

router.post(
  '/login',
  validateRequest(AuthValidation.login),
  AuthController.login
);

// 🔥 Role based examples
router.get('/admin', auth('ADMIN'), (req, res) => {
  res.send('Admin Access');
});

router.get('/seller', auth('SELLER', 'ADMIN'), (req, res) => {
  res.send('Seller Access');
});

router.get('/delivery', auth('DELIVERY_BOY'), (req, res) => {
  res.send('Delivery Access');
});

export const AuthRoutes = router;