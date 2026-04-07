import { Book } from './book.model';

export interface LoanUser {
  id: number;
  name: string;
  email: string;
  cedula: string;
  role?: string;
}

export interface Loan {
  id: number;
  bookId: number;
  bookTitle: string;
  userId: number;
  userName: string;
  loanDate: string;
  returnDate: string | null;
  returned: boolean;
}