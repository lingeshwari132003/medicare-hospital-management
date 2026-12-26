
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Billing {
  billingId?: number;

  patient: {
    patientId: number;
    firstName?: string;
    lastName?: string;
  };

  billingDate: string;
  consultationFee: number;
  medicineCharges: number;
  laboratoryCharges: number;
  totalAmount: number;
  paymentStatus: string;
}

@Injectable({
  providedIn: 'root'
})
export class BillingService {

  private apiUrl = 'http://localhost:8081/api/billings';

  constructor(private http: HttpClient) {}

  getBillings(): Observable<Billing[]> {
    return this.http.get<Billing[]>(this.apiUrl);
  }

  addBilling(billing: Billing): Observable<Billing> {
    return this.http.post<Billing>(this.apiUrl, billing);
  }

  getBillingById(id: number): Observable<Billing> {
    return this.http.get<Billing>(`${this.apiUrl}/${id}`);
  }

  deleteBilling(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      responseType: 'text'
    });
  }

  updateBilling(id: number, billing: Billing): Observable<Billing> {
    return this.http.put<Billing>(
      `${this.apiUrl}/${id}`,
      billing
    );
  }
}
