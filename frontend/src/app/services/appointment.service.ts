
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Appointment {
  appointmentId?: number;

  patient: {
    patientId: number;
    firstName?: string;
    lastName?: string;
  };

  doctor: {
    doctorId: number;
    firstName?: string;
    lastName?: string;
  };

  appointmentDate: string;
  appointmentTime: string;
  reason: string;
  status?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  private apiUrl = 'http://localhost:8081/api/appointments';

  constructor(private http: HttpClient) {}

  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(this.apiUrl);
  }

  addAppointment(appointment: Appointment): Observable<Appointment> {
    return this.http.post<Appointment>(this.apiUrl, appointment);
  }

  getAppointmentById(id: number): Observable<Appointment> {
    return this.http.get<Appointment>(`${this.apiUrl}/${id}`);
  }

  updateAppointment(
    id: number,
    appointment: Appointment
  ): Observable<Appointment> {
    return this.http.put<Appointment>(
      `${this.apiUrl}/${id}`,
      appointment
    );
  }

  deleteAppointment(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      responseType: 'text'
    });
  }
}
