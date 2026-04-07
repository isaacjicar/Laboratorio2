import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../../../core/models/book.model';

@Component({
  selector: 'app-book-detail-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-detail-modal.html'
})
export class BookDetailModalComponent {
  @Input() book!: Book | null;

  @Output() close = new EventEmitter<void>();
  @Output() increaseStock = new EventEmitter<void>();
  @Output() decreaseStock = new EventEmitter<void>();
  @Output() editBook = new EventEmitter<Book>();

  getCategoryName(): string {
    if (!this.book) return '';
    if (typeof this.book.category === 'string') return this.book.category;
    return this.book.category?.name || 'Sin categoría';
  }
}