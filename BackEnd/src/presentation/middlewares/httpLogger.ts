import type { RequestHandler } from 'express';
import logger from '../../infrastructure/logger/Logger.js';

export const httpLogger: RequestHandler = (req, res, next) => {
    const startTime = Date.now();

    res.on('finish', () => {
        const duration = Date.now() - startTime;

        logger.info('HTTP request completed', {
            requestId: req.requestId,
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode,
            duration,
            ip: req.ip
        });
    });

    next();
};