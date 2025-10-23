import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LeaveService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/LeaveRequest`;

  private getHeaders() {
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${localStorage.getItem('token')}`
      })
    };
  }

  getPendingLeaves() {
    return this.http.get(`${this.baseUrl}/Pending`, this.getHeaders());
  }

  updateLeaveStatus(id: string, status: string) {
    return this.http.patch(
      `${this.baseUrl}/${id}/status?status=${status}`, 
      {}, 
      this.getHeaders()
    );
  }

  createLeave(leaveData: any) {
    return this.http.post(
      `${this.baseUrl}/CreateLeave`,
      leaveData,
      this.getHeaders()
    );
  }
}
