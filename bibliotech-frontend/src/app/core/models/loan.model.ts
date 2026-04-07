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
  loanDate: string;
  returnDate: string | null;
  returned: boolean;
  book: Book;
  user: LoanUser;
}