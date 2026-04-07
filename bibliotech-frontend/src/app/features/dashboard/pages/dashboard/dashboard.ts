import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { SidebarComponent } from '../../../../shared/components/sidebar/sidebar';
import { HeaderComponent } from '../../../../shared/components/header/header';
import { BooksPageComponent } from '../../../books/pages/books-page/books-page';
import { BookDetailModalComponent } from '../../../books/components/book-detail-modal/book-detail-modal';
import { LoansPageComponent } from '../../../loans/pages/loans-page/loans-page';
import { AdminBooksManagementComponent } from '../../../books/pages/admin-books-management/admin-books-management';
import { AdminCategoriesComponent } from '../../../categories/pages/admin-categories/admin-categories';

import { BooksService } from '../../../../core/services/books';
import { CategoryService } from '../../../../core/services/category';
import { LoansService } from '../../../../core/services/loans';

import { Book } from '../../../../core/models/book.model';
import { Loan } from '../../../../core/models/loan.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    HeaderComponent,
    BooksPageComponent,
    BookDetailModalComponent,
    LoansPageComponent,
    AdminBooksManagementComponent,
    AdminCategoriesComponent
  ],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {
  activeMenu: string = 'Libros';
  searchQuery: string = '';
  selectedCategory: string = 'Todas';

  books: Book[] = [];
  allBooks: Book[] = [];
  categories: string[] = ['Todas'];

  loans: Loan[] = [];
  cedulaSearch: string = '';

  selectedBook: Book | null = null;
  showBookModal: boolean = false;

  constructor(
    private booksService: BooksService,
    private categoryService: CategoryService,
    private loansService: LoansService,
    private router: Router
  ) {}

  ngOnInit(): void {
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

  onIncreaseStock(): void {
    console.log('Aumentar stock');
  }

  onDecreaseStock(): void {
    console.log('Disminuir stock');
  }

  onCedulaSearchChange(value: string): void {
    this.cedulaSearch = value;
  }

  onReturnBook(loanId: number): void {
    this.loansService.returnLoan(loanId).subscribe({
      next: () => {
        this.loadLoans();
        this.loadBooks();
      },
      error: (err) => {
        console.error('Error devolviendo préstamo', err);
      }
    });
  }

  onEditBook(book: Book): void {
    this.showBookModal = false;
    this.activeMenu = 'Administrar Libros';
  }

  onAddBook(): void {
    this.activeMenu = 'Administrar Libros';
  }

  onLogout(): void {
    localStorage.clear();
    this.router.navigate(['/']);
  }
}