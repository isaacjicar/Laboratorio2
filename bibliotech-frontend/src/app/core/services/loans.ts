import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Loan } from '../models/loan.model';

@Injectable({
  providedIn: 'root'
})
export class LoansService {
  private apiUrl = 'http://localhost:8080/api/v1/prestamos';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Loan[]> {
    return this.http.get<Loan[]>(this.apiUrl);
  }

  returnLoan(id: number): Observable<Loan> {
    return this.http.patch<Loan>(`${this.apiUrl}/${id}/devolver`, {});
  }

  getByUserId(userId: number): Observable<Loan[]> {
    return this.http.get<Loan[]>(`${this.apiUrl}/user/${userId}`);
  }

  createLoan(request: { userId: number; bookId: number }): Observable<Loan> {
    return this.http.post<Loan>(this.apiUrl, request);
  }
}