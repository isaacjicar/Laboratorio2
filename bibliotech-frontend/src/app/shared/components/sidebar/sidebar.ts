import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html'
})
export class SidebarComponent {
  @Input() activeMenu: string = 'Libros';
  @Input() totalBooks: number = 0;
  @Output() menuChange = new EventEmitter<string>();

  menuItems = ['Libros', 'Préstamos', 'Administrar Libros', 'Administrar Categorías'];

  selectMenu(menu: string): void {
    this.menuChange.emit(menu);
  }
}