import express from 'express';

import { registerMiddleware, loginMiddleware } from './auth.middleware.js';
import { registerService, loginService } from './auth.service.js';

const authRouter = express.Router();

authRouter.post('/register', registerMiddleware, registerService);

authRouter.post('/login', loginMiddleware, loginService);

export default authRouter;