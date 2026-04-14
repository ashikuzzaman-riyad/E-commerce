import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../utils/asyncHelper';

import { AuthService } from './auth.service';
import sendResponse from '../../utils/sendResponse';

const register = catchAsync(async (req: Request, res: Response) => {
  const result = await AuthService.register(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'User registered successfully',
    data: result,
  });
});

const login = catchAsync(async (req: Request, res: Response) => {
  const result = await AuthService.login(req.body);

  // 🍪 cookie set
  res.cookie('accessToken', result.accessToken, {
    httpOnly: true,
    secure: false, // production এ true হবে (https)
    sameSite: 'lax',
  });

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: result,
  });
});

export const AuthController = {
  register,
  login,
};