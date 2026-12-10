import { Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types';

// Requires a non-empty 'x-student-id' header, otherwise 401 Unauthorized
export const requireStudentHeader = (req: Request, _res: Response, next: NextFunction): void => {
  const studentId = req.header('x-student-id');

  if (!studentId || studentId.trim() === '') {
    return next(new AppError('Missing or empty x-student-id header', 401));
  }

  next();
};

// Validates body: name (string, length >= 2) and price (number > 0), otherwise 400 Bad Request
export const validateNewItem = (req: Request, _res: Response, next: NextFunction): void => {
  const { name, price } = (req.body ?? {}) as { name?: unknown; price?: unknown };
  const errors: string[] = [];

  if (typeof name !== 'string' || name.trim().length < 2) {
    errors.push('name must be a string with at least 2 characters');
  }
  if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
    errors.push('price must be a number greater than 0');
  }

  if (errors.length > 0) {
    return next(new AppError(`Invalid item: ${errors.join('; ')}`, 400));
  }

  next();
};
