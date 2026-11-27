
import { User } from '../../../domain/entities/User.js';
import { UserRole } from '../../../domain/enums/UserRole.js';

import { User as PrismaUser, UserRole as PrismaUserRole, Prisma,} from '../../../generated/prisma-client/client.js';

export class UserMapper {

    public static toDomain(data: PrismaUser): User {
        return new User(
            data.id,
            data.name,
            data.email,
            data.passwordHash,
            data.role as UserRole,
            data.isProfessional,
            data.isActive,
            data.deactivatedAt,
            data.barbershopId
        );
    }

    public static toPersistence(user: User): Prisma.UserUncheckedCreateInput {
        return {
            name: user.name,
            email: user.email,
            passwordHash: user.getPasswordHashForPersistence(),
            role: user.role === UserRole.OWNER ? PrismaUserRole.OWNER : PrismaUserRole.PROFESSIONAL,
            isProfessional: user.isProfessional,
            isActive: user.isActive,
            deactivatedAt: user.deactivatedAt,
            barbershopId: user.barbershopId
        };
    }
}
