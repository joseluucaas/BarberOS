import { Request, Response } from 'express';
import { FindUserByIdUseCase } from '../../application/use-cases/user/FindUserByIdUseCase.js';

export class UserController {
    constructor(private readonly findUserByIdUseCase: FindUserByIdUseCase) {}

    public async findById(req: Request, res: Response): Promise<Response> {
        const id = Number(req.params.id);

        const barbershopId = Number(req.user.barbershopId);

        const user = await this.findUserByIdUseCase.execute({
            id,
            barbershopId
        });

        return res.status(200).json(user);
    }
}
