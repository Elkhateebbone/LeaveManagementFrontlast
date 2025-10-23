import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaveService } from '../../services/leave.service';

@Component({
  selector: 'app-pending-leaves',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-leaves.component.html'
})
export class PendingLeavesComponent implements OnInit {
  private leaveService = inject(LeaveService);
  leaves: any[] = [];

  ngOnInit() {
    this.loadPendingLeaves();
  }

  loadPendingLeaves() {
    this.leaveService.getPendingLeaves().subscribe({
      next: (res: any) => (this.leaves = res),
      error: (err) => console.error(err)
    });
  }

  updateStatus(id: string, status: string) {
    this.leaveService.updateLeaveStatus(id, status).subscribe({
      next: () => this.loadPendingLeaves(),
      error: (err) => console.error(err)
    });
  }
}
