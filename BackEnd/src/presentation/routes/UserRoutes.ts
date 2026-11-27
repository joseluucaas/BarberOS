import { Router } from 'express';
import { UserController } from '../controllers/UserController.js';

export class UserRoutes {
    public static register( router: Router, userController: UserController ): void {
        router.get('/users/:id', (req, res, next) => {
                userController.findById(req, res).catch(next);
            }
        );
    }
}
