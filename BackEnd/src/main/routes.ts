import { Router } from 'express';
import { UserRoutes } from '../presentation/routes/UserRoutes.js';
import { makeUserController } from './factories/makeUserController.js';

const router = Router();

UserRoutes.register(router, makeUserController());



export default router;