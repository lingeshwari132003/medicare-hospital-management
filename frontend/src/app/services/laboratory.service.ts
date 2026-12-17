
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LaboratoryTest {
  testId?: number;
  testName: string;
  testType: string;
  patientName: string;
  testDate: string;
  testResult: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class LaboratoryService {

  private apiUrl = 'http://localhost:8081/api/laboratory-tests';

  constructor(private http: HttpClient) {}

  addTest(test: LaboratoryTest): Observable<LaboratoryTest> {
    return this.http.post<LaboratoryTest>(this.apiUrl, test);
  }

  getTests(): Observable<LaboratoryTest[]> {
    return this.http.get<LaboratoryTest[]>(this.apiUrl);
  }

  getTestById(id: number): Observable<LaboratoryTest> {
    return this.http.get<LaboratoryTest>(`${this.apiUrl}/${id}`);
  }

  updateTest(id: number, test: LaboratoryTest): Observable<LaboratoryTest> {
    return this.http.put<LaboratoryTest>(`${this.apiUrl}/${id}`, test);
  }

  deleteTest(id: number): Observable<string> {
    return this.http.delete(
      `${this.apiUrl}/${id}`,
      { responseType: 'text' }
    );
  }
}
