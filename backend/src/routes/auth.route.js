import express from 'express';
import { login, register, varifyToken } from '../controllers/auth.controller.js';
const app = express();

const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/varify', varifyToken);

export default authRouter