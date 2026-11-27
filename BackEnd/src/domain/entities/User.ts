import { UserRole } from '../enums/UserRole.js';

export class User {
    private _id: number | null;
    private _name: string;
    private _email: string;
    private _passwordHash: string;
    private _role: UserRole;
    private _isProfessional: boolean;
    private _isActive: boolean;
    private readonly _barbershopId: number;
    private _deactivatedAt: Date | null;

    constructor(
        id: number | null,
        name: string,
        email: string,
        passwordHash: string,
        role: UserRole,
        isProfessional: boolean,
        isActive: boolean,
        deactivatedAt: Date | null,
        barbershopId: number
    ) {
        // Validar identificador, caso exista
        if (id !== null && (!Number.isInteger(id) || id <= 0)) {
            throw new Error('Invalid user ID.');
        }

        if (!Number.isInteger(barbershopId) || barbershopId <= 0) {
            throw new Error('Invalid barbershop ID.');
        }

        // Validar tipos booleanos
        if (typeof isActive !== 'boolean') {
            throw new Error('isActive must be a boolean value.');
        }

        if (typeof isProfessional !== 'boolean') {
            throw new Error('isProfessional must be a boolean value.');
        }

        // Validar papel do usuário
        if (!Object.values(UserRole).includes(role)) {
            throw new Error('Invalid user role.');
        }

        // Validar regras do papel
        if (role === UserRole.PROFESSIONAL && !isProfessional) {
            throw new Error('A professional user must have professional mode enabled.');
        }

        // Validar estado da conta e data de desativação
        if (isActive && deactivatedAt !== null) {
            throw new Error('An active user cannot have a deactivation date.');
        }

        if (!isActive) {
            if (!(deactivatedAt instanceof Date)) {
                throw new Error('An inactive user must have a valid deactivation date.');
            }

            if (Number.isNaN(deactivatedAt.getTime())) {
                throw new Error('Invalid deactivation date.');
            }
        }

        // Validar e normalizar e-mail
        const normalizedEmail = email.trim().toLowerCase();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            throw new Error('Invalid email format.');
        }

        // Inicializar propriedades
        this._id = id;
        this._name = this.validateName(name);
        this._email = normalizedEmail;
        this._passwordHash = this.validatePasswordHash(passwordHash);
        this._role = role;
        this._isProfessional = isProfessional;
        this._isActive = isActive;
        this._deactivatedAt = deactivatedAt === null ? null : new Date(deactivatedAt.getTime());
        this._barbershopId = barbershopId;
    }

    // Getters

    public get id(): number | null {
        return this._id;
    }

    public get name(): string {
        return this._name;
    }

    public get email(): string {
        return this._email;
    }

    public get role(): UserRole {
        return this._role;
    }

    public get isProfessional(): boolean {
        return this._isProfessional;
    }

    public get isActive(): boolean {
        return this._isActive;
    }

    public get deactivatedAt(): Date | null {
        return this._deactivatedAt === null
            ? null
            : new Date(this._deactivatedAt.getTime());
    }

    public get barbershopId(): number {
        return this._barbershopId;
    }

    // Acesso controlado ao hash para persistência

    public getPasswordHashForPersistence(): string {
        return this._passwordHash;
    }

    // Métodos privados de validação

    private validateName(name: string): string {
        const normalizedName = name.trim().replace(/\s+/g, ' ');

        if (normalizedName.length === 0) {
            throw new Error('Name cannot be empty or consist only of spaces.');
        }

        if (normalizedName.length < 2 || normalizedName.length > 100) {
            throw new Error('Name must be between 2 and 100 characters long.');
        }

        if (/[^\p{L}\p{M}\s'_]/u.test(normalizedName)) {
            throw new Error('Name contains invalid characters. Only letters, spaces, underscores, and apostrophes are allowed.');
        }

        if (/^['_]|['_]$|_{2,}/.test(normalizedName)) {
            throw new Error('Name cannot start or end with an underscore or apostrophe, or contain consecutive underscores.');
        }

        return normalizedName;
    }

    private validatePasswordHash(passwordHash: string): string {
        const bcryptRegex = /^\$2[aby]\$(1[0-4])\$[./A-Za-z0-9]{53}$/;

        if (!bcryptRegex.test(passwordHash)) {
            throw new Error('Invalid password hash.');
        }

        return passwordHash;
    }

    // Métodos públicos de comportamento

    public updateName(newName: string): void {
        this._name = this.validateName(newName);
    }

    public updatePasswordHash(newPasswordHash: string): void {
        this._passwordHash = this.validatePasswordHash(newPasswordHash);
    }

    public enableProfessionalMode(): void {
        this._isProfessional = true;
    }

    public disableProfessionalMode(): void {
        if (this._role === UserRole.PROFESSIONAL) {
            throw new Error('Cannot disable professional mode for a user with the PROFESSIONAL role.');
        }

        this._isProfessional = false;
    }

    public promoteToOwner(): void {
        if (this._role === UserRole.OWNER) {
            throw new Error('User already has the OWNER role.');
        }

        this._role = UserRole.OWNER;
    }

    public deactivate(): void {
        if (!this._isActive) {
            throw new Error('User is already inactive.');
        }

        this._isActive = false;
        this._deactivatedAt = new Date();
    }

    public reactivate(): void {
        if (this._isActive) {
            throw new Error('User is already active.');
        }

        this._isActive = true;
        this._deactivatedAt = null;
    }
}

