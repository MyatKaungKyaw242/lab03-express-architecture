// Shape of an item stored in the in-memory array
export interface Item {
  id: number;
  name: string;
  price: number;
  createdAt: string;
}

// Body expected when creating a new item
export interface NewItemInput {
  name: string;
  price: number;
}

// Custom error class carrying an HTTP status code
export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}
