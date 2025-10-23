import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { LeaveService } from '../../services/leave.service';
import { Router } from '@angular/router'; // <- import Router

@Component({
  selector: 'app-create-leave',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-leave.component.html',
  styleUrls: ['./create-leave.component.css']
})
export class CreateLeaveComponent implements OnInit {
  leaveForm: FormGroup;
  private leaveService = inject(LeaveService);
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private router: Router) {
    this.leaveForm = this.fb.group({
      leaveType: ['Annual', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      reason: ['', Validators.required]
    });
  }

  ngOnInit() {}

  submit() {
    if (this.leaveForm.invalid) return;

    this.leaveService.createLeave(this.leaveForm.value).subscribe({
    next: (res) => {
    alert('Leave request created successfully!');
    this.router.navigate(['/pending-leaves']); // redirect
  },
      error: (err) => this.errorMessage = err.error || 'Failed to create leave request'
    });
  }
}
