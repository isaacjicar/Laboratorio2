import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../../../core/models/book.model';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-card.html'
})
export class BookCardComponent {
  @Input() book!: Book;
  @Output() viewDetail = new EventEmitter<Book>();
  @Output() edit = new EventEmitter<Book>();

  getCategoryName(): string {
    if (typeof this.book.category === 'string') {
      return this.book.category;
    }
    return this.book.category?.name || 'Sin categoría';
  }
}