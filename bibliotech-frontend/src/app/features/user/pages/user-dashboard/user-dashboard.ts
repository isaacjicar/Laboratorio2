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

  myLoans: Loan[] = [];

  selectedBook: Book | null = null;
  showBookModal: boolean = false;

  showSuccessModal: boolean = false;
  successMessage: string = '';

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
    if (!this.user?.id) return;

    this.loansService.getByUserId(this.user.id).subscribe({
      next: (data) => {
        this.myLoans = data;
        console.log('Mis préstamos desde backend:', data);
      },
      error: (err) => {
        console.error('Error cargando mis préstamos', err);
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
    if (!this.user?.id) {
      alert('No se encontró el usuario logueado');
      return;
    }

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

        this.successMessage = `El préstamo de "${book.title}" se realizó correctamente.`;
        this.showSuccessModal = true;
        this.activeMenu = 'Mis Préstamos';
      },
      error: (err) => {
        console.error('Error solicitando préstamo', err);
        console.error('Respuesta backend:', err.error);
        alert('No se pudo solicitar el préstamo');
      }
    });
  }

  closeSuccessModal(): void {
    this.showSuccessModal = false;
    this.successMessage = '';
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