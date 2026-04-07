import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-home.html'
})
export class UserHomeComponent {
  @Input() userName: string = '';
  @Input() totalBooks: number = 0;
  @Input() activeLoans: number = 0;

  @Output() navigateToBooks = new EventEmitter<void>();
  @Output() navigateToLoans = new EventEmitter<void>();
}