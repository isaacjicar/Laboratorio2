import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../../../core/models/book.model';

@Component({
  selector: 'app-user-book-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-book-card.html'
})
export class UserBookCardComponent {
  @Input() book!: Book;
  @Output() viewDetails = new EventEmitter<Book>();
  @Output() requestLoan = new EventEmitter<Book>();

  getCategoryName(): string {
    if (typeof this.book.category === 'string') return this.book.category;
    return this.book.category?.name || 'Sin categoría';
  }

  getAvailable(): number {
    return this.book.available_quantity ?? 0;
  }
}