import { Router, Request, Response, NextFunction } from 'express';
import { AppError, Item, NewItemInput } from '../types/item.types';
import { requireStudentHeader, validateNewItem } from '../middlewares/validator.middleware';

const itemsRouter = Router();

// In-memory data store
const items: Item[] = [
  { id: 1, name: 'Wireless Mouse', price: 590, createdAt: new Date().toISOString() },
  { id: 2, name: 'USB-C Hub', price: 1290, createdAt: new Date().toISOString() },
];
let nextId = 3;

// GET /api/v1/items — all items
itemsRouter.get('/', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'success', count: items.length, data: items });
});

// GET /api/v1/items/:id — one item
itemsRouter.get('/:id', (req: Request, res: Response, next: NextFunction) => {
  const id = Number(req.params.id);
  const item = items.find((i) => i.id === id);

  if (!item) {
    return next(new AppError('Item not found', 404));
  }

  res.status(200).json({ status: 'success', data: item });
});

// POST /api/v1/items — create (header + body validation)
itemsRouter.post('/', [requireStudentHeader, validateNewItem], (req: Request, res: Response) => {
  const { name, price } = req.body as NewItemInput;

  const newItem: Item = {
    id: nextId++,
    name: name.trim(),
    price,
    createdAt: new Date().toISOString(),
  };
  items.push(newItem);

  res.status(201).json({ status: 'success', data: newItem });
});

// DELETE /api/v1/items/:id — remove (header validation)
itemsRouter.delete('/:id', [requireStudentHeader], (req: Request, res: Response, next: NextFunction) => {
  const id = Number(req.params.id);
  const index = items.findIndex((i) => i.id === id);

  if (index === -1) {
    return next(new AppError('Item not found', 404));
  }

  const [removed] = items.splice(index, 1);
  res.status(200).json({ status: 'success', message: 'Item deleted', data: removed });
});

export default itemsRouter;
