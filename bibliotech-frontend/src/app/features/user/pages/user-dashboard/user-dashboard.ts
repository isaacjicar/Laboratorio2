import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { UserSidebarComponent } from '../../components/user-sidebar/user-sidebar';
import { UserHeaderComponent } from '../../components/user-header/user-header';
import { UserHomeComponent } from '../user-home/user-home';
import { UserBooksComponent } from '../user-books/user-books';
import { UserBookDetailModalComponent } from '../../components/user-book-detail-modal/user-book-detail-modal';
import { UserMyLoansComponent } from '../user-my-loans/user-my-loans';

import { BooksService } from '../../../../core/services/books';
import { CategoryService } from '../../../../core/services/category';
import { LoansService } from '../../../../core/services/loans';

import { Book } from '../../../../core/models/book.model';
import { Loan } from '../../../../core/models/loan.model';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    UserSidebarComponent,
    UserHeaderComponent,
    UserHomeComponent,
    UserBooksComponent,
    UserBookDetailModalComponent,
    UserMyLoansComponent
  ],
  templateUrl: './user-dashboard.html'
})
export class UserDashboardComponent implements OnInit {
  activeMenu: string = 'Inicio';
  searchQuery: string = '';
  selectedCategory: string = 'Todas';

  books: Book[] = [];
  allBooks: Book[] = [];
  categories: string[] = ['Todas'];

  loans: Loan[] = [];
  myLoans: Loan[] = [];

  selectedBook: Book | null = null;
  showBookModal: boolean = false;

  user: any = null;
  userName: string = '';

  constructor(
    private booksService: BooksService,
    private categoryService: CategoryService,
    private loansService: LoansService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const userData = localStorage.getItem('user');
    this.user = userData ? JSON.parse(userData) : null;
    this.userName = this.user?.name || 'Usuario';

    this.loadBooks();
    this.loadCategories();
    this.loadLoans();
  }

  loadBooks(): void {
    this.booksService.getAll().subscribe({
      next: (data) => {
        this.allBooks = data;
        this.books = data;
      },
      error: (err) => {
        console.error('Error cargando libros', err);
      }
    });
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = ['Todas', ...data.map(c => c.name)];
      },
      error: (err) => {
        console.error('Error cargando categorías', err);
      }
    });
  }

  loadLoans(): void {
    this.loansService.getAll().subscribe({
      next: (data) => {
        this.loans = data;

        console.log('Todos los préstamos:', data);
        console.log('Usuario logueado:', this.user);

        this.myLoans = data.filter(loan =>
          loan.user?.id === this.user?.id ||
          loan.user?.cedula === this.user?.cedula
        );

        console.log('Mis préstamos filtrados:', this.myLoans);
      },
      error: (err) => {
        console.error('Error cargando préstamos', err);
      }
    });
  }

  onMenuChange(menu: string): void {
    this.activeMenu = menu;
  }

  onSearchChange(value: string): void {
    this.searchQuery = value;

    if (!value.trim()) {
      this.books = this.allBooks;
      return;
    }

    this.booksService.searchByTitle(value).subscribe({
      next: (data) => {
        this.books = data;
      },
      error: (err) => {
        console.error('Error buscando libros', err);
      }
    });
  }

  onCategoryChange(category: string): void {
    this.selectedCategory = category;
  }

  onViewBook(book: Book): void {
    this.selectedBook = book;
    this.showBookModal = true;
  }

  closeBookModal(): void {
    this.showBookModal = false;
    this.selectedBook = null;
  }

    onRequestLoan(book: Book): void {
      const payload = {
        userId: this.user.id,
        bookId: book.id
      };

      console.log('Payload préstamo:', payload);

      this.loansService.createLoan(payload).subscribe({
        next: () => {
          this.closeBookModal();
          this.loadLoans();
          this.loadBooks();
          alert('Préstamo solicitado correctamente');
        },
        error: (err) => {
          console.error('Error solicitando préstamo', err);
          console.error('Respuesta backend:', err.error);
          alert('No se pudo solicitar el préstamo');
        }
      });
}
  goToBooks(): void {
    this.activeMenu = 'Libros';
  }

  goToLoans(): void {
    this.activeMenu = 'Mis Préstamos';
  }

  onLogout(): void {
    localStorage.clear();
    this.router.navigate(['/']);
  }

  get activeLoansCount(): number {
    return this.myLoans.filter(l => !l.returned).length;
  }
}