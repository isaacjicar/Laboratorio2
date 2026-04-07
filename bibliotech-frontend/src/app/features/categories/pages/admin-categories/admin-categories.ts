import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryAdminService } from '../../../../core/services/category-admin';

@Component({
  selector: 'app-admin-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-categories.html'
})
export class AdminCategoriesComponent implements OnInit {
  categories: any[] = [];
  editingCategory: any = null;

  newCategory = {
    name: ''
  };

  constructor(private categoryService: CategoryAdminService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (err) => {
        console.error('Error cargando categorías', err);
      }
    });
  }

  onAddCategory(): void {
    this.categoryService.create(this.newCategory).subscribe({
      next: () => {
        this.loadCategories();
        this.newCategory = { name: '' };
      },
      error: (err) => {
        console.error('Error creando categoría', err);
      }
    });
  }

  onUpdateCategory(): void {
    if (!this.editingCategory) return;

    this.categoryService.update(this.editingCategory.id, this.editingCategory).subscribe({
      next: () => {
        this.loadCategories();
        this.editingCategory = null;
      },
      error: (err) => {
        console.error('Error actualizando categoría', err);
      }
    });
  }

  onDeleteCategory(id: number): void {
    this.categoryService.delete(id).subscribe({
      next: () => {
        this.loadCategories();
      },
      error: (err) => {
        console.error('Error eliminando categoría', err);
      }
    });
  }

  startEdit(category: any): void {
    this.editingCategory = { ...category };
  }

  cancelEdit(): void {
    this.editingCategory = null;
  }
}