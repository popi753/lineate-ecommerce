import express from 'express';

import { registerMiddleware } from './auth.middleware.js';
import { registerService } from './auth.service.js';

const authRouter = express.Router();

authRouter.post('/register', registerMiddleware, registerService);

export default authRouter;