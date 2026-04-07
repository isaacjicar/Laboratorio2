import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../../../core/models/book.model';
import { BookCardComponent } from '../../components/book-card/book-card';

@Component({
  selector: 'app-books-page',
  standalone: true,
  imports: [CommonModule, BookCardComponent],
  templateUrl: './books-page.html'
})
export class BooksPageComponent {
  @Input() books: Book[] = [];
  @Input() categories: string[] = [];
  @Input() selectedCategory: string = 'Todas';

  @Output() categoryChange = new EventEmitter<string>();
  @Output() viewBook = new EventEmitter<Book>();
  @Output() editBook = new EventEmitter<Book>();

  getFilteredBooks(): Book[] {
    if (this.selectedCategory === 'Todas') {
      return this.books;
    }

    return this.books.filter(book => {
      if (typeof book.category === 'string') {
        return book.category === this.selectedCategory;
      }
      return book.category?.name === this.selectedCategory;
    });
  }
}