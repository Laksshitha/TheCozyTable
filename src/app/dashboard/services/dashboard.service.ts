import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiUrl = 'http://localhost:3000/orderSummary'; // JSON Server URL
  constructor(private http: HttpClient) {}

  getOrderSummary(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  /**
   * Fetches income data by aggregating totals from the order summary.
   */
  getIncomeData(): Observable<any[]> {
    return this.getOrderSummary().pipe(
      map((orders) => {
        const incomeMap: { [date: string]: number } = {};
        orders.forEach((order) => {
          if (incomeMap[order.orderDate]) {
            incomeMap[order.orderDate] += order.total;
          } else {
            incomeMap[order.orderDate] = order.total;
          }
        });

        return Object.keys(incomeMap).map((date) => ({
          date,
          income: incomeMap[date],
        }));
      })
    );
  }
  getFeedbackData(): Observable<any[]> {
    const feedbackUrl = 'http://localhost:3000/feedbacks'; // Update URL for feedbacks
    return this.http.get<any[]>(feedbackUrl);
  }
  
}
