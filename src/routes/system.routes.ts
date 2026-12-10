import { Router, Request, Response, NextFunction } from 'express';
import { AppError } from '../types/item.types';

const systemRouter = Router();

// GET /api/v1/system/health
systemRouter.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// GET /api/v1/system/error-test — forwards a demo error to the global error handler
systemRouter.get('/error-test', (_req: Request, _res: Response, next: NextFunction) => {
  next(new AppError('Demo server error', 500));
});

export default systemRouter;
