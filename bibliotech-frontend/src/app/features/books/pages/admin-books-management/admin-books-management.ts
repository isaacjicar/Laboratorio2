import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BooksService } from '../../../../core/services/books';
import { CategoryService } from '../../../../core/services/category';
import { Book } from '../../../../core/models/book.model';

@Component({
  selector: 'app-admin-books-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-books-management.html'
})
export class AdminBooksManagementComponent implements OnInit {
  books: Book[] = [];
  categories: any[] = [];
  editingBook: any = null;

  newBook: any = {
    title: '',
    author: '',
    isbn: '',
    categoryId: null,
    available_quantity: 1
  };

  constructor(
    private booksService: BooksService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadBooks();
    this.loadCategories();
  }

  loadBooks(): void {
    this.booksService.getAll().subscribe({
      next: (data) => {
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
        this.categories = data;
      },
      error: (err) => {
        console.error('Error cargando categorías', err);
      }
    });
  }

  onAddBook(): void {
    const payload = {
      title: this.newBook.title,
      author: this.newBook.author,
      isbn: this.newBook.isbn,
      categoryId: this.newBook.categoryId,
      available_quantity: this.newBook.available_quantity
    };

    console.log('Payload crear libro:', payload);

    this.booksService.create(payload).subscribe({
      next: () => {
        this.loadBooks();
        this.resetNewBook();
      },
      error: (err) => {
        console.error('Error creando libro', err);
        console.error('Respuesta backend:', err.error);
      }
    });
  }

  onUpdateBook(): void {
    if (!this.editingBook) return;

    const payload = {
      title: this.editingBook.title,
      author: this.editingBook.author,
      isbn: this.editingBook.isbn,
      categoryId: this.editingBook.categoryId,
      available_quantity: this.editingBook.available_quantity
    };

    console.log('Payload actualizar libro:', payload);

    this.booksService.update(this.editingBook.id, payload).subscribe({
      next: () => {
        this.loadBooks();
        this.editingBook = null;
      },
      error: (err) => {
        console.error('Error actualizando libro', err);
        console.error('Respuesta backend:', err.error);
      }
    });
  }

  onDeleteBook(id: number): void {
    this.booksService.delete(id).subscribe({
      next: () => {
        this.loadBooks();
      },
      error: (err) => {
        console.error('Error eliminando libro', err);
      }
    });
  }

  startEdit(book: Book): void {
    this.editingBook = {
      id: book.id,
      title: book.title,
      author: book.author,
      isbn: book.isbn,
      available_quantity: book.available_quantity,
      categoryId: typeof book.category === 'object' ? book.category?.id : null
    };
  }

  cancelEdit(): void {
    this.editingBook = null;
  }

  resetNewBook(): void {
    this.newBook = {
      title: '',
      author: '',
      isbn: '',
      categoryId: null,
      available_quantity: 1
    };
  }

  getCategoryName(book: Book): string {
    if (typeof book.category === 'string') {
      return book.category;
    }
    return book.category?.name || '';
  }
}