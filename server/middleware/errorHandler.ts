// server/middleware/errorHandler.ts
import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error(`[Error Handler] ${req.method} ${req.originalUrl}:`, err);

  const isDbUnavailable =
    err.code === 'DATABASE_UNAVAILABLE' ||
    err.message?.includes('DATABASE_UNAVAILABLE') ||
    err.name === 'ServiceUnavailable' ||
    err.code === 'ServiceUnavailable' ||
    err.code === 'ECONNREFUSED' ||
    err.code === 'ETIMEDOUT';

  const statusCode = isDbUnavailable ? 503 : (err.status || err.statusCode || 500);
  const errorCode = isDbUnavailable ? 'DATABASE_UNAVAILABLE' : (err.code || 'INTERNAL_SERVER_ERROR');
  const message = isDbUnavailable
    ? 'The CognoDB graph database is currently unavailable. Please check connectivity and try again.'
    : (err.message || 'An unexpected error occurred while processing the graph request.');

  res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message
    }
  });
}
