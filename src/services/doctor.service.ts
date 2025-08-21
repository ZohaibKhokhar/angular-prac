import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';


export interface Doctor {
  doctorID: number;
  doctorName: string;
  doctorAge: number;
  doctorEmail: string;
  doctorPhoneNumber: string;
}

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private appURL='https://localhost:7182/api/Doctor';
  constructor(private http:HttpClient) { }

  getDoctors():Observable<Doctor[]> {
    return this.http.get<Doctor[]>(this.appURL);
  }
  

}
