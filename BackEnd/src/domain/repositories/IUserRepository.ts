import { User } from '../entities/User.js';

export interface IUserRepository {
    findById(id: number, barbershopId: number): Promise<User | null>;
    findByEmail(email: string, barbershopId: number): Promise<User | null>;
    create(user: User): Promise<User>;
    update(user: User): Promise<void>;
}