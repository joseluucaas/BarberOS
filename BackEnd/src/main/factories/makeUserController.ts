
import { PrismaUserRepository } from '../../infrastructure/database/repositories/PrismaUserRepository.js';

import { FindUserByIdUseCase } from '../../application/use-cases/user/FindUserByIdUseCase.js';

import { UserController } from '../../presentation/controllers/UserController.js';

export function makeUserController(): UserController {
    const userRepository = new PrismaUserRepository();

    const findUserByIdUseCase = new FindUserByIdUseCase(
        userRepository
    );

    const userController = new UserController(
        findUserByIdUseCase
    );

    return userController;
}
