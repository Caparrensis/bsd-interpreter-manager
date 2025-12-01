import { AttachedFile } from '../../../core/models/appointment.model';

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FileUploadComponent } from './file-upload.component';
import { Appointment } from '../../../core/models/appointment.model';
import { AppointmentService } from '../../../core/services/appointment.service';

@Component({
  selector: 'app-appointment-detail',
  standalone: true,
  imports: [CommonModule, FileUploadComponent],
  templateUrl: './appointment-detail.component.html',
  styleUrls: ['./appointment-detail.component.scss']
})
export class AppointmentDetailComponent {
  @Input() appointment!: Appointment;

  constructor(private appointmentService: AppointmentService) {}

  onFileAttached(fileUrl: string) {
    if (!this.appointment.attachedFiles) {
      this.appointment.attachedFiles = [];
    }
    if (this.appointment.attachedFiles.length >= 2) {
      alert('Maximum 2 files per appointment.');
      return;
    }
    this.appointment.attachedFiles.push({ url: fileUrl, name: 'Document', type: 'Other', id: Date.now().toString() });
    this.appointmentService.updateAppointment(this.appointment);
  }
}
