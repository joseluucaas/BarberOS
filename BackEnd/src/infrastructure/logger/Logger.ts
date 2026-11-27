
import winston from 'winston';

const sensitiveKeys = [
    'password',
    'token',
    'accessToken',
    'refreshToken',
    'authorization',
    'cookie',
    'secret'
];

const redactSensitiveData = winston.format((info) => {
    const isSensitiveKey = (key: string): boolean => {
        return sensitiveKeys.some((sensitiveKey) =>
            key.toLowerCase().includes(sensitiveKey.toLowerCase())
        );
    };

    const redact = (value: unknown): unknown => {
        if (Array.isArray(value)) {
            return value.map(redact);
        }

        if (value !== null && typeof value === 'object') {
            const result: Record<string, unknown> = {};

            for (const [key, nestedValue] of Object.entries(value)) {
                result[key] = isSensitiveKey(key)
                    ? '[REDACTED]'
                    : redact(nestedValue);
            }

            return result;
        }

        return value;
    };

    for (const key of Object.keys(info)) {
        if (
            key === 'message' ||
            key === 'stack' ||
            key === 'level' ||
            key === 'timestamp'
        ) {
            continue;
        }

        info[key] = isSensitiveKey(key)
            ? '[REDACTED]'
            : redact(info[key]);
    }

    return info;
});

const isProduction = process.env.NODE_ENV === 'production';

const logFormat = winston.format.combine(
    winston.format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss'
    }),

    winston.format.errors({
        stack: true
    }),

    winston.format.splat(),

    redactSensitiveData(),

    winston.format.json()
);

const developmentFormat = winston.format.combine(
    winston.format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss'
    }),

    winston.format.errors({
        stack: true
    }),

    winston.format.splat(),

    redactSensitiveData(),

    winston.format.colorize({
        all: true
    }),

    winston.format.printf(({ timestamp, level, message, stack, ...metadata }) => {
        const metadataString = Object.keys(metadata).length
            ? JSON.stringify(metadata, null, 2)
            : '';

        return `${timestamp} ${level}: ${stack || message}${
            metadataString ? `\n${metadataString}` : ''
        }`;
    })
);

const transports: winston.transport[] = [
    new winston.transports.Console({
        format: isProduction ? logFormat : developmentFormat
    })
];

if (isProduction) {
    transports.push(
        new winston.transports.File({
            filename: 'logs/error.log',
            level: 'error',
            format: logFormat
        }),

        new winston.transports.File({
            filename: 'logs/combined.log',
            format: logFormat
        })
    );
}

const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || (isProduction ? 'info' : 'debug'),

    defaultMeta: {
        service: 'BarberOS'
    },

    transports
});

export default logger;
