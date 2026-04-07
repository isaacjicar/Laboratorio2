import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../../../core/models/book.model';

@Component({
  selector: 'app-user-book-detail-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-book-detail-modal.html'
})
export class UserBookDetailModalComponent {
  @Input() book!: Book | null;
  @Output() close = new EventEmitter<void>();
  @Output() requestLoan = new EventEmitter<Book>();

  getCategoryName(): string {
    if (!this.book) return '';
    if (typeof this.book.category === 'string') return this.book.category;
    return this.book.category?.name || 'Sin categoría';
  }

  getAvailable(): number {
    return this.book?.available_quantity ?? 0;
  }
}