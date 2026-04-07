import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../../../core/models/book.model';
import { UserBookCardComponent } from '../../components/user-book-card/user-book-card';

@Component({
  selector: 'app-user-books',
  standalone: true,
  imports: [CommonModule, UserBookCardComponent],
  templateUrl: './user-books.html'
})
export class UserBooksComponent {
  @Input() books: Book[] = [];
  @Input() categories: string[] = [];
  @Input() selectedCategory: string = 'Todas';

  @Output() categoryChange = new EventEmitter<string>();
  @Output() viewBook = new EventEmitter<Book>();
  @Output() requestLoan = new EventEmitter<Book>();

  getFilteredBooks(): Book[] {
    if (this.selectedCategory === 'Todas') return this.books;

    return this.books.filter(book => {
      if (typeof book.category === 'string') return book.category === this.selectedCategory;
      return book.category?.name === this.selectedCategory;
    });
  }
}