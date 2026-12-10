import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types';

// Global error handler — must have 4 parameters so Express treats it as an error handler
export const globalErrorHandler = (err: Error, req: Request, res: Response, _next: NextFunction): void => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err instanceof SyntaxError && 'body' in err) {
    // Malformed JSON body from express.json()
    statusCode = 400;
    message = 'Malformed JSON body';
  } else {
    console.error(err);
  }

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  });
};
