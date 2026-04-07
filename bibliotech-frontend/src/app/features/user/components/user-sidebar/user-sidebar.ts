import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-sidebar.html'
})
export class UserSidebarComponent {
  @Input() activeMenu: string = 'Inicio';
  @Output() menuChange = new EventEmitter<string>();

  menuItems = ['Inicio', 'Libros', 'Mis Préstamos'];

  selectMenu(menu: string): void {
    this.menuChange.emit(menu);
  }
}