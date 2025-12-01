import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { MatTabsModule } from '@angular/material/tabs';
import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FileUploadComponent } from '../file-upload/file-upload.component';
import { AppointmentService } from '../../../core/services/appointment.service';
import { LocationService } from '../../../core/services/location.service';
import { ContactService } from '../../../core/services/contact.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, take } from 'rxjs';
import { map } from 'rxjs/operators';
import { Appointment } from '../../../core/models/appointment.model';
import { JobTypeService } from '../../../core/services/job-type.service';
import { JobType } from '../../../core/models/job-type.model';
import { Location } from '../../../core/models/location.model';
import { Contact } from '../../../core/models/contact.model';
import { ChangeDetectorRef } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatTabsModule,
  ],
  templateUrl: './appointment-form.component.html',
  styleUrls: ['./appointment-form.component.scss']
})
export class AppointmentFormComponent implements OnInit {
    jobTypes: JobType[] = [];
  onFileTypeChange(index: number, newType: string): void {
    if (this.model.attachedFiles && this.model.attachedFiles[index]) {
      this.model.attachedFiles[index].type = newType as 'Signed Form' | 'Request Message' | 'Other';
      this.appointmentService.updateAppointment(this.model);
    }
  }
  isLoading = true;
  isCompletionMode = false;
  @Input() appointment?: Appointment;
  model: Appointment = {
    id: '',
    date: new Date(),
    startTime: '',
    endTime: '',
    requestedHours: 1,
    actualStartTime: null,
    actualEndTime: null,
    actualHoursWorked: null,
    locationId: '',
    jobType: null,
    contactId: '',
    language: 'Spanish',
    referralType: 'From Pool',
    comments: '',
    status: 'Scheduled',
    completionDateTime: null,
    hourlyRate: null,
    cancelledBy: null,
    cancellationTimestamp: null,
    hoursNotice: null,
    isBillable: null,
    cancellationReason: null,
    paymentStatus: null,
    paymentDate: null,
    disputeNotes: null,
    attachedFiles: [],
  };
    validReferralTypes = ['From Pool', 'Individual'];

  isDragging = false;
  selectedDocType: 'Signed Form' | 'Request Message' | 'Other' = 'Signed Form';

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  cancel(): void {
    this.router.navigate(['/appointments']);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.handleFileUpload(files[0]);
    }
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.handleFileUpload(file);
    }
  }

  handleFileUpload(file: File): void {
    if (!this.model.id) {
      this.showError('Please save the appointment first before uploading documents');
      return;
    }
    this.isUploading = true;
    this.appointmentService.uploadFile(this.model.id, file).subscribe({
      next: (url) => {
        if (!this.model.attachedFiles) {
          this.model.attachedFiles = [];
        }
        this.model.attachedFiles.push({
          url: url,
          name: file.name,
          type: this.selectedDocType || 'Other',
          id: Date.now().toString()
        });
        // Auto-save after upload, but stay on form
        this.appointmentService.updateAppointment(this.model).then(() => {
          this.isUploading = false;
          this.showSuccess('Document uploaded successfully!');
        });
      },
      error: (err) => {
        console.error('Upload error:', err);
        this.isUploading = false;
        this.showError('Upload failed: ' + err.message);
      }
    });
  }

  removeFile(index: number): void {
    if (confirm('Remove this document?') && this.model.attachedFiles) {
      this.model.attachedFiles.splice(index, 1);
      this.appointmentService.updateAppointment(this.model);
    }
  }

  // Backward compatibility for old string[] format
  normalizeAttachedFiles(appointment: Appointment): void {
    if (appointment.attachedFiles && Array.isArray(appointment.attachedFiles)) {
      this.model.attachedFiles = appointment.attachedFiles.map((file: any) => {
        if (typeof file === 'string') {
          return { url: file, name: 'Document', type: 'Other' as const };
        }
        return file;
      });
    }
  }

  locations: Location[] = [];
  contacts: Contact[] = [];
  selectedContact: Contact | null = null;
  selectedFile: File | null = null;
  isUploading = false;

  constructor(
    private appointmentService: AppointmentService,
    private locationService: LocationService,
    private contactService: ContactService,
    private jobTypeService: JobTypeService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {}

  confirmDelete(): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Appointment',
        message: 'Are you sure you want to delete this appointment? This action is permanent and cannot be undone.',
        confirmText: 'Delete',
        cancelText: 'Cancel',
        isDestructive: true
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.appointmentService.deleteAppointment(this.model.id).then(() => {
          this.showSuccess('Appointment deleted successfully');
          this.router.navigate(['/appointments']);
        }).catch((err: any) => {
          this.showError('Error deleting appointment: ' + err.message);
        });
      }
    });
  }

  onContactChange(): void {
    if (this.model.contactId) {
      this.selectedContact = this.contacts.find(
        c => `${c.firstName} ${c.lastName}` === this.model.contactId
      ) || null;
    } else {
      this.selectedContact = null;
    }
  }

  ngOnInit() {
        // Load active job types for dropdown
        this.jobTypeService.getJobTypes().subscribe(types => {
          this.jobTypes = types.filter(jt => jt.isActive).sort((a, b) => a.name.localeCompare(b.name));
        });
    this.locationService.getLocations().pipe(take(1)).subscribe(locations => {
      this.locations = locations;
    });
    this.contactService.getContacts().pipe(take(1)).subscribe(contacts => {
      this.contacts = contacts;
      this.onContactChange();
    });
    this.route.queryParams.subscribe(params => {
      if (params['complete'] === 'true') {
        this.isCompletionMode = true;
      }
    });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isLoading = true;
      this.appointmentService.getAppointmentById(id).subscribe({
        next: (appointment) => {
          if (appointment) {
            this.model = {
              ...appointment,
              completionDateTime:
                appointment.completionDateTime && typeof (appointment.completionDateTime as any).toDate === 'function'
                  ? (appointment.completionDateTime as any).toDate()
                  : appointment.completionDateTime,
              cancellationTimestamp:
                appointment.cancellationTimestamp && typeof (appointment.cancellationTimestamp as any).toDate === 'function'
                  ? (appointment.cancellationTimestamp as any).toDate()
                  : appointment.cancellationTimestamp,
              paymentDate:
                appointment.paymentDate && typeof (appointment.paymentDate as any).toDate === 'function'
                  ? (appointment.paymentDate as any).toDate()
                  : appointment.paymentDate
            };
            this.normalizeAttachedFiles(appointment);
            this.onAppointmentLoaded();
            this.onContactChange();
          }
          this.isLoading = false;
          this.cdr.detectChanges();
            this.onLocationChange();
        },
        error: (err) => {
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      });
    } else {
      this.isLoading = false;
      if (this.appointment) {
        this.model = { ...this.appointment };
        this.onContactChange();
      }
    }
  }
    selectedLocation: Location | null = null;

    onLocationChange(): void {
      if (this.model.locationId) {
        this.selectedLocation = this.locations.find(
          l => l.name === this.model.locationId
        ) || null;
      } else {
        this.selectedLocation = null;
      }
    }

  onAppointmentLoaded(): void {
    if (this.isCompletionMode && this.model.status !== 'Completed') {
      this.model.status = 'Completed';
      this.model.actualStartTime = this.model.startTime;
      this.model.actualEndTime = this.model.endTime;
      this.calculateActualHours();
    }
  }

  calculateActualHours(): void {
    if (this.model.actualStartTime && this.model.actualEndTime) {
      const [startHour, startMin] = this.model.actualStartTime.split(':').map(Number);
      const [endHour, endMin] = this.model.actualEndTime.split(':').map(Number);
      const startTotalMinutes = startHour * 60 + startMin;
      const endTotalMinutes = endHour * 60 + endMin;
      let diffMinutes = endTotalMinutes - startTotalMinutes;
      if (diffMinutes < 0) {
        diffMinutes += 24 * 60;
      }
      this.model.actualHoursWorked = Math.ceil(diffMinutes / 60);
    }
  }

  // Removed duplicate and string[]-based file methods. All file handling is now via handleFileUpload and removeFile(index).

  isFormValid(): boolean {
    return !!(this.model.date && this.model.startTime && this.model.endTime && this.model.locationId && this.model.language);
  }

  loadAppointmentForEdit(appointment: Appointment): void {
    this.model = { ...appointment };
    if (appointment.date && !(appointment.date instanceof Date)) {
      this.model.date = new Date(appointment.date);
    }
  }

  showError(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['error-snackbar']
    });
  }

  showSuccess(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }

  save(): void {
    if (!this.isFormValid()) {
      this.showError('Please fill in all required fields: Date, Start Time, End Time, Location, and Language');
      return;
    }
    const appointmentToSave = {
      ...this.model,
      date: this.model.date instanceof Date ? this.model.date : new Date(this.model.date)
    };
    if (this.model.id && this.model.id !== '') {
      this.appointmentService.updateAppointment(appointmentToSave).then(() => {
        this.showSuccess('Appointment saved successfully');
        // Stay on form
      });
    } else {
      this.model.id = Date.now().toString();
      this.appointmentService.addAppointment(appointmentToSave).then(() => {
        this.showSuccess('Appointment saved successfully');
        // Stay on form
      });
    }
  }

  saveAndClose(): void {
    if (!this.isFormValid()) {
      this.showError('Please fill in all required fields: Date, Start Time, End Time, Location, and Language');
      return;
    }
    const appointmentToSave = {
      ...this.model,
      date: this.model.date instanceof Date ? this.model.date : new Date(this.model.date)
    };
    if (this.model.id && this.model.id !== '') {
      this.appointmentService.updateAppointment(appointmentToSave).then(() => {
        this.showSuccess('Appointment saved successfully');
        this.router.navigate(['/appointments']);
      });
    } else {
      this.model.id = Date.now().toString();
      this.appointmentService.addAppointment(appointmentToSave).then(() => {
        this.showSuccess('Appointment saved successfully');
        this.router.navigate(['/appointments']);
      });
    }
  }

  calculateRequestedHours(): void {
    if (this.model.startTime && this.model.endTime) {
      const [startHour, startMin] = this.model.startTime.split(':').map(Number);
      const [endHour, endMin] = this.model.endTime.split(':').map(Number);
      const startTotalMinutes = startHour * 60 + startMin;
      const endTotalMinutes = endHour * 60 + endMin;
      let diffMinutes = endTotalMinutes - startTotalMinutes;
      if (diffMinutes < 0) {
        diffMinutes += 24 * 60;
      }
      this.model.requestedHours = Math.ceil(diffMinutes / 60);
    }
  }

  onStatusChange(): void {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (this.model.status === 'Completed') {
      const appointmentDate = new Date(this.model.date);
      appointmentDate.setHours(0, 0, 0, 0);
      if (appointmentDate > today) {
        this.showError('You cannot mark an appointment as Completed if it is in the future.');
        this.model.status = 'Scheduled';
        return;
      }
      // Pre-fill actual times with scheduled times if not already set
      if (!this.model.actualStartTime) {
        this.model.actualStartTime = this.model.startTime;
      }
      if (!this.model.actualEndTime) {
        this.model.actualEndTime = this.model.endTime;
      }
      this.model.completionDateTime = new Date();
      this.model.paymentStatus = 'Pending Payment';
      this.calculateActualHours();
    } else if (this.model.status === 'Cancelled by BSD') {
      this.model.cancelledBy = 'BSD';
      this.model.cancellationTimestamp = new Date();
    } else if (this.model.status === 'Cancelled by Interpreter') {
      this.model.cancelledBy = 'Interpreter';
      this.model.cancellationTimestamp = new Date();
    } else if (this.model.status === 'Scheduled') {
      this.model.cancelledBy = null;
      this.model.cancellationTimestamp = null;
      this.model.completionDateTime = null;
      this.model.paymentStatus = null;
    }
  }
}
