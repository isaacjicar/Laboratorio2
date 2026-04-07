export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  available_quantity: number;
  category?: {
    id: number;
    name: string;
  } | string;
}