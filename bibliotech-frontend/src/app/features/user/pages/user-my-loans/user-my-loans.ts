import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Loan } from '../../../../core/models/loan.model';

@Component({
  selector: 'app-user-my-loans',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-my-loans.html'
})
export class UserMyLoansComponent {
  @Input() loans: Loan[] = [];

  get activeLoans(): Loan[] {
    return this.loans.filter(l => !l.returned);
  }

  formatDate(date: string | null): string {
    if (!date) return '-';
    return new Date(date).toLocaleDateString();
  }
}