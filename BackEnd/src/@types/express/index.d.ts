
declare global {
    namespace Express {
        interface User {
            id: number;
            barbershopId: number;
            role: 'OWNER' | 'PROFESSIONAL';
        }

        interface Request {
            user: User;
            requestId: string;
        }
    }
}

export {};
