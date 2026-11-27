
import { User } from '../../../domain/entities/User.js';
import { IUserRepository } from '../../../domain/repositories/IUserRepository.js';

import prisma from '../prisma/PrismaClient.js';
import { UserMapper } from '../mappers/UserMapper.js';

export class PrismaUserRepository implements IUserRepository {

    public async findById( id: number, barbershopId: number ): Promise<User | null> {

        const user = await prisma.user.findUnique({
            where: {
                id_barbershopId: {
                    id,
                    barbershopId
                }  
            }
        });

        return user ? UserMapper.toDomain(user) : null;
    }

    public async findByEmail( email: string, barbershopId: number ): Promise<User | null> {

        const user = await prisma.user.findUnique({
            where: {
                barbershopId_email: {
                    barbershopId,
                    email: email.trim().toLowerCase()
                }
            }
        });

        return user ? UserMapper.toDomain(user) : null;
    }

    public async create(user: User): Promise<User> {

        const data = UserMapper.toPersistence(user);

        const createdUser = await prisma.user.create({
            data
        });

        return UserMapper.toDomain(createdUser);
    }

    public async update(user: User): Promise<void> {

        if (user.id === null) {
            throw new Error('Cannot update a user without an ID.');
        }

        const data = UserMapper.toPersistence(user);

        await prisma.user.update({
            where: {
                id_barbershopId: {
                    id: user.id,
                    barbershopId: user.barbershopId
                }
            },
            data
        });
   }
}