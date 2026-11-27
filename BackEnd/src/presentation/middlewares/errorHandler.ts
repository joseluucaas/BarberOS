import type { ErrorRequestHandler } from 'express';

import logger from '../../infrastructure/logger/Logger.js';
import { AppError } from '../../application/errors/AppError.js';

export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
    void next;

    const isOperationalError = error instanceof AppError;

    const statusCode = isOperationalError ? error.statusCode : 500;

    const message = isOperationalError ? error.message : 'Internal server error.';

    if (isOperationalError) {
        logger.warn('Operational error', {
            error: error.message,
            statusCode,
            method: req.method,
            url: req.originalUrl,
            requestId: req.requestId
        });
    } else {
        logger.error('Unexpected application error', {
            error: error.message,
            stack: error.stack,
            method: req.method,
            url: req.originalUrl,
            statusCode,
            requestId: req.requestId
        });
    }

    return res.status(statusCode).json({
        status: 'error',
        message
    });
};