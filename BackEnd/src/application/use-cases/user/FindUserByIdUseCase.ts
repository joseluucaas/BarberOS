import { User } from '../../../domain/entities/User.js';
import { IUserRepository } from '../../../domain/repositories/IUserRepository.js';
import { AppError } from '../../errors/AppError.js';

interface FindUserByIdInput { id: number; barbershopId: number;}

export class FindUserByIdUseCase {
    constructor(private readonly userRepository: IUserRepository) 
    {}

    public async execute({
        id,
        barbershopId
    }: FindUserByIdInput): Promise<User> {
        const user = await this.userRepository.findById(id, barbershopId);

        if (!user) {
            throw new AppError('User not found.', 404);
        }

        return user;
    }
}
