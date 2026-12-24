import express from 'express';

import { registerMiddleware, loginMiddleware, checkProfileMiddleware } from './auth.middleware.js';
import { registerService, loginService, profileService } from './auth.service.js';

const authRouter = express.Router();

authRouter.post('/register', registerMiddleware, registerService);

authRouter.post('/login', loginMiddleware, loginService);

authRouter.get('/profile', checkProfileMiddleware, profileService);

export default authRouter;