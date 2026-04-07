import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.html'
})
export class HeaderComponent {
  @Input() searchQuery: string = '';
  @Output() searchQueryChange = new EventEmitter<string>();
  @Output() addBook = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();

  onSearchChange(value: string): void {
    this.searchQueryChange.emit(value);
  }
}