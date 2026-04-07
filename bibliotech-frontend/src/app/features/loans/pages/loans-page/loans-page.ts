import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Loan } from '../../../../core/models/loan.model';

@Component({
  selector: 'app-loans-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './loans-page.html'
})
export class LoansPageComponent {
  @Input() loans: Loan[] = [];
  @Input() cedulaSearch: string = '';

  @Output() cedulaSearchChange = new EventEmitter<string>();
  @Output() returnBook = new EventEmitter<number>();

  onSearchChange(value: string): void {
    this.cedulaSearchChange.emit(value);
  }

  get filteredLoans(): Loan[] {
    if (!this.cedulaSearch.trim()) {
      return this.loans;
    }

    const search = this.cedulaSearch.trim().toLowerCase();

    return this.loans.filter(
      loan =>
        loan.userName?.toLowerCase().includes(search) ||
        loan.userId?.toString().includes(search)
    );
  }

  get activeLoans(): number {
    return this.filteredLoans.filter(l => !l.returned).length;
  }

  get returnedLoans(): number {
    return this.filteredLoans.filter(l => l.returned).length;
  }

  get overdueLoans(): number {
    return 0;
  }

  getStatus(loan: Loan): 'activo' | 'devuelto' {
    return loan.returned ? 'devuelto' : 'activo';
  }

  formatDate(date: string | null): string {
    if (!date) return '-';
    return new Date(date).toLocaleDateString();
  }
}