import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-header.html'
})
export class UserHeaderComponent {
  @Input() searchQuery: string = '';
  @Input() userName: string = '';
  @Output() searchQueryChange = new EventEmitter<string>();
  @Output() logout = new EventEmitter<void>();

  onSearchChange(value: string): void {
    this.searchQueryChange.emit(value);
  }
}