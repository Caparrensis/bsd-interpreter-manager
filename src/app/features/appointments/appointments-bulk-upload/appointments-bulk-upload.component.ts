import { Component, OnInit, ViewChild, ChangeDetectorRef, NgZone, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { registerAllModules } from 'handsontable/registry';
import Handsontable from 'handsontable';
import { AppointmentService } from '../../../core/services/appointment.service';
import { LocationService } from '../../../core/services/location.service';
import { ContactService } from '../../../core/services/contact.service';
import { Appointment } from '../../../core/models/appointment.model';
import { JobTypeService } from '../../../core/services/job-type.service';
import { JobType } from '../../../core/models/job-type.model';
import { Location } from '../../../core/models/location.model';
import { Contact } from '../../../core/models/contact.model';
import { take } from 'rxjs/operators';

registerAllModules();

@Component({
  selector: 'app-appointments-bulk-upload',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './appointments-bulk-upload.component.html',
  styleUrls: ['./appointments-bulk-upload.component.scss']
})
export class AppointmentsBulkUploadComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('hotContainer') hotContainer!: ElementRef;
  private hotInstance: Handsontable | null = null;
  
  jobTypes: JobType[] = [];
  jobTypeNames: string[] = [];
  locationsLoaded = false;
  contactsLoaded = false;
  dataset: any[] = [];
  locations: Location[] = [];
  contacts: Contact[] = [];
  locationNames: string[] = [];
  contactNames: string[] = [];
  validLanguages = ['Spanish', 'French', 'Mandarin', 'Vietnamese', 'Korean', 'Russian', 'Arabic', 'Other'];
  validReferralTypes = ['From Pool', 'Individual'];
  validStatuses = ['Scheduled', 'Completed', 'Cancelled by BSD', 'Cancelled by Interpreter'];

  constructor(
    private appointmentService: AppointmentService,
    private locationService: LocationService,
    private contactService: ContactService,
    private jobTypeService: JobTypeService,
    private router: Router,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {
    this.dataset = Array(10).fill(null).map(() => ({
      date: '',
      startTime: '',
      endTime: '',
      location: '',
      jobType: '',
      contact: '',
      language: '',
      referralType: '',
      status: 'Scheduled',
      comments: ''
    }));
  }

  ngOnInit(): void {
    // Load job types for dropdown
    this.jobTypeService.getJobTypes().pipe(take(1)).subscribe(types => {
      this.jobTypes = types.filter(jt => jt.isActive);
      this.jobTypeNames = this.jobTypes.map(jt => jt.name);
      this.updateDropdownSources();
    });
    
    // Load locations for dropdown
    this.locationService.getLocations().pipe(take(1)).subscribe(locations => {
      this.locations = locations;
      this.locationNames = locations.map(loc => loc.name);
      this.locationsLoaded = true;
      this.updateDropdownSources();
    });
    
    // Load contacts for dropdown
    this.contactService.getContacts().pipe(take(1)).subscribe(contacts => {
      this.contacts = contacts;
      this.contactNames = contacts.map(c => `${c.firstName} ${c.lastName}`);
      this.contactsLoaded = true;
      this.updateDropdownSources();
    });
  }

  ngAfterViewInit(): void {
    // Create Handsontable instance manually outside Angular zone
    this.ngZone.runOutsideAngular(() => {
      this.hotInstance = new Handsontable(this.hotContainer.nativeElement, {
        data: this.dataset,
        colHeaders: ['Date*', 'Start Time*', 'End Time*', 'Location*', 'Job Type', 'Contact', 'Language*', 'Referral Type', 'Status', 'Comments'],
        columns: [
          { data: 'date', type: 'text' },
          { data: 'startTime', type: 'text' },
          { data: 'endTime', type: 'text' },
          { data: 'location', type: 'dropdown', source: this.locationNames },
          { data: 'jobType', type: 'dropdown', source: this.jobTypeNames },
          { data: 'contact', type: 'dropdown', source: this.contactNames },
          { data: 'language', type: 'dropdown', source: this.validLanguages },
          { data: 'referralType', type: 'dropdown', source: this.validReferralTypes },
          { data: 'status', type: 'dropdown', source: this.validStatuses },
          { data: 'comments', type: 'text' }
        ],
        rowHeaders: true,
        stretchH: 'all',
        height: 400,
        minRows: 10,
        minSpareRows: 2,
        contextMenu: true,
        licenseKey: 'non-commercial-and-evaluation'
      });
      console.log('Handsontable created manually:', this.hotInstance);
    });
  }

  ngOnDestroy(): void {
    if (this.hotInstance) {
      this.hotInstance.destroy();
    }
  }

  cancel(): void {
    this.router.navigate(['/appointments']);
  }

  updateDropdownSources(): void {
    if (this.hotInstance) {
      this.hotInstance.updateSettings({
        columns: [
          { data: 'date', type: 'text' },
          { data: 'startTime', type: 'text' },
          { data: 'endTime', type: 'text' },
          { data: 'location', type: 'dropdown', source: this.locationNames },
          { data: 'jobType', type: 'dropdown', source: this.jobTypeNames },
          { data: 'contact', type: 'dropdown', source: this.contactNames },
          { data: 'language', type: 'dropdown', source: this.validLanguages },
          { data: 'referralType', type: 'dropdown', source: this.validReferralTypes },
          { data: 'status', type: 'dropdown', source: this.validStatuses },
          { data: 'comments', type: 'text' }
        ]
      });
    }
  }

  calculateRequestedHours(startTime: string, endTime: string): number {
    if (!startTime || !endTime) return 1;
    
    let startMinutes = this.parseTimeToMinutes(startTime);
    let endMinutes = this.parseTimeToMinutes(endTime);
    
    if (startMinutes === null || endMinutes === null) return 1;
    
    let diffMinutes = endMinutes - startMinutes;
    if (diffMinutes < 0) {
      diffMinutes += 24 * 60;
    }
    
    return Math.ceil(diffMinutes / 60);
  }

  parseTimeToMinutes(time: string): number | null {
    if (!time) return null;
    
    const match12h = time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (match12h) {
      let hours = parseInt(match12h[1]);
      const minutes = parseInt(match12h[2]);
      const period = match12h[3].toUpperCase();
      
      if (period === 'PM' && hours !== 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;
      
      return hours * 60 + minutes;
    }
    
    const match24h = time.match(/(\d{1,2}):(\d{2})/);
    if (match24h) {
      const hours = parseInt(match24h[1]);
      const minutes = parseInt(match24h[2]);
      return hours * 60 + minutes;
    }
    
    return null;
  }

  formatDateForStorage(dateStr: string): string {
    if (!dateStr) return '';
    const match = dateStr.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (match) {
      const month = match[1].padStart(2, '0');
      const day = match[2].padStart(2, '0');
      const year = match[3];
      return `${year}-${month}-${day}`;
    }
    return dateStr;
  }

  formatTimeForStorage(timeStr: string): string {
    if (!timeStr) return '';
    
    const match = timeStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (match) {
      let hours = parseInt(match[1]);
      const minutes = match[2];
      const period = match[3].toUpperCase();
      
      if (period === 'PM' && hours !== 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;
      
      return `${hours.toString().padStart(2, '0')}:${minutes}`;
    }
    
    return timeStr;
  }

  validate(): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    const rowsWithData: any[] = [];

    if (!this.locationsLoaded) {
      errors.push('Locations are still loading. Please wait and try again.');
      return { valid: false, errors };
    }

    // Get current data from Handsontable
    const currentData = this.hotInstance?.getData() || [];
    const colHeaders = ['date', 'startTime', 'endTime', 'location', 'jobType', 'contact', 'language', 'referralType', 'status', 'comments'];
    
    currentData.forEach((rowArray: any[], index: number) => {
      const row: any = {};
      colHeaders.forEach((key, i) => {
        row[key] = rowArray[i] || '';
      });

      if (!row.date && !row.startTime && !row.endTime && !row.location) {
        return;
      }

      if (!row.date || row.date.toString().trim() === '') {
        errors.push(`Row ${index + 1}: Date is required`);
      }

      if (!row.startTime || row.startTime.toString().trim() === '') {
        errors.push(`Row ${index + 1}: Start Time is required`);
      }

      if (!row.endTime || row.endTime.toString().trim() === '') {
        errors.push(`Row ${index + 1}: End Time is required`);
      }

      if (!row.location || row.location.toString().trim() === '') {
        errors.push(`Row ${index + 1}: Location is required`);
      } else {
        const locationValue = row.location.toString().replace(/[\u200B-\u200D\uFEFF]/g, '').trim().replace(/\s+/g, ' ');
        const isValidLocation = this.locationNames.some((name: string) => {
          if (name === row.location) return true;
          const normalizedSource = name.replace(/[\u200B-\u200D\uFEFF]/g, '').trim().replace(/\s+/g, ' ').toLowerCase();
          return normalizedSource === locationValue.toLowerCase();
        });
        if (!isValidLocation) {
          errors.push(`Row ${index + 1}: Invalid Location "${locationValue}". Must be an existing location.`);
        }
      }

      if (!row.language || row.language.toString().trim() === '') {
        errors.push(`Row ${index + 1}: Language is required`);
      } else {
        const languageValue = row.language.toString().trim();
        const languageMatch = this.validLanguages.find(
          lang => lang.toLowerCase() === languageValue.toLowerCase()
        );
        if (!languageMatch) {
          errors.push(`Row ${index + 1}: Invalid Language.`);
        }
      }

      if (row.date && row.startTime && row.endTime && row.location && row.language) {
        rowsWithData.push(row);
      }
    });

    return { valid: errors.length === 0 && rowsWithData.length > 0, errors };
  }

  validateAndSave(): void {
    const validation = this.validate();

    if (!validation.valid) {
      if (validation.errors.length > 0) {
        this.snackBar.open(validation.errors.slice(0, 5).join('\n') + (validation.errors.length > 5 ? `\n...and ${validation.errors.length - 5} more errors` : ''), 'Close', {
          duration: 10000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      } else {
        this.snackBar.open('Please enter at least one appointment', 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      }
      return;
    }

    // Get current data from Handsontable
    const currentData = this.hotInstance?.getData() || [];
    const colHeaders = ['date', 'startTime', 'endTime', 'location', 'jobType', 'contact', 'language', 'referralType', 'status', 'comments'];
    
    const appointmentsToAdd: any[] = [];
    currentData.forEach((rowArray: any[]) => {
      const row: any = {};
      colHeaders.forEach((key, i) => {
        row[key] = rowArray[i] || '';
      });
      if (row.date && row.startTime && row.endTime && row.location && row.language) {
        appointmentsToAdd.push(row);
      }
    });

    let savedCount = 0;
    appointmentsToAdd.forEach(row => {
      const requestedHours = this.calculateRequestedHours(row.startTime, row.endTime);
      const locationValue = row.location.toString().trim();
      const exactLocationName = this.locationNames.find(
        name => name.toLowerCase() === locationValue.toLowerCase()
      ) || locationValue;
      const jobTypeValue = row.jobType ? row.jobType.toString().trim() : '';
      const exactJobTypeName = this.jobTypeNames.find(
        name => name.toLowerCase() === jobTypeValue.toLowerCase()
      ) || jobTypeValue;
      const contactValue = row.contact ? row.contact.toString().trim() : '';
      const exactContactName = this.contactNames.find(
        name => name.toLowerCase() === contactValue.toLowerCase()
      ) || contactValue;

      const appointment: Partial<Appointment> = {
        date: new Date(this.formatDateForStorage(row.date)),
        startTime: this.formatTimeForStorage(row.startTime),
        endTime: this.formatTimeForStorage(row.endTime),
        locationId: exactLocationName,
        jobType: exactJobTypeName || null,
        contactId: exactContactName,
        language: row.language,
        referralType: row.referralType || 'From Pool',
        status: row.status || 'Scheduled',
        requestedHours: requestedHours,
        comments: row.comments || '',
        actualStartTime: null,
        actualEndTime: null,
        actualHoursWorked: null,
        completionDateTime: null,
        paymentStatus: null,
        cancelledBy: null,
        cancellationTimestamp: null,
        hoursNotice: null,
        isBillable: null,
        cancellationReason: null,
        paymentDate: null,
        disputeNotes: null,
        attachedFiles: []
      };

      this.appointmentService.addAppointment(appointment as Appointment);
      savedCount++;
    });

    this.snackBar.open(`Successfully added ${savedCount} appointments!`, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });

    setTimeout(() => {
      this.router.navigate(['/appointments']);
    }, 1500);
  }
}
