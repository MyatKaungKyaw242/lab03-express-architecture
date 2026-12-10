import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { requestLoggerMiddleware } from './middlewares/logger.middleware';
import { globalErrorHandler } from './middlewares/error.middleware';
import systemRouter from './routes/system.routes';
import itemsRouter from './routes/items.routes';
import { AppError } from './types/item.types';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Resolves correctly under both `tsx src/index.ts` and `node dist/index.js`
const publicDir = path.join(process.cwd(), 'public');

// [1] Static files at / and /static
app.use(express.static(publicDir));
app.use('/static', express.static(publicDir));

// [2] Request logger
app.use(requestLoggerMiddleware);

// [3] JSON body parser
app.use(express.json());

// [4] Modular routers
app.use('/api/v1/system', systemRouter);
app.use('/api/v1/items', itemsRouter);

// [5] 404 handler for unmatched routes
app.use((req: Request, _res: Response, next: NextFunction) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
});

// [6] Global error handler (must be last)
app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
