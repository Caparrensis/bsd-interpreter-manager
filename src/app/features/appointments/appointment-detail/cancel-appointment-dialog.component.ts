import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Appointment } from '../../../core/models/appointment.model';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cancel-appointment-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatRadioModule,
    MatInputModule,
    MatCheckboxModule,
    FormsModule,
    CommonModule
  ],
  templateUrl: './cancel-appointment-dialog.component.html',
  styleUrls: ['./cancel-appointment-dialog.component.scss']
})
export class CancelAppointmentDialogComponent {
  cancelledBy: 'BSD' | 'Interpreter' = 'BSD';
  isBillable: boolean = false;
  cancellationReason: string = '';

  constructor(
    public dialogRef: MatDialogRef<CancelAppointmentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { appointment: Appointment }
  ) {}

  get hoursNotice(): number {
    const now = new Date();
    const start = new Date(this.data.appointment.date);
    const diffMs = start.getTime() - now.getTime();
    return Math.max(0, Math.round(diffMs / (1000 * 60 * 60)));
  }

  confirm(): void {
    const status = this.cancelledBy === 'BSD' ? 'Cancelled by BSD' : 'Cancelled by Interpreter';
    const updated = {
      ...this.data.appointment,
      status,
      cancelledBy: this.cancelledBy,
      cancellationTimestamp: new Date(),
      hoursNotice: this.hoursNotice,
      isBillable: this.isBillable,
      cancellationReason: this.cancellationReason
    };
    this.dialogRef.close(updated);
  }

  goBack(): void {
    this.dialogRef.close();
  }
}
