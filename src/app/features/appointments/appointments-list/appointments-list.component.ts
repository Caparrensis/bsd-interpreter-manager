import { Component, ViewChild, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { AppointmentService } from '../../../core/services/appointment.service';
import { Appointment } from '../../../core/models/appointment.model';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatSort } from '@angular/material/sort';
import { CancelAppointmentDialogComponent } from '../appointment-detail/cancel-appointment-dialog.component';
import { MatTabsModule } from '@angular/material/tabs';
import { FormsModule } from '@angular/forms';
import { take } from 'rxjs/operators';
import { ExcelExportService } from '../../../core/services/excel-export.service';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ActivatedRoute } from '@angular/router';
import { LocationService } from '../../../core/services/location.service';
import { Location } from '../../../core/models/location.model';

@Component({
  selector: 'app-appointments-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatDialogModule,
    MatCardModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatTableModule,
    MatSortModule,
    MatTabsModule,
    FormsModule,
    MatTooltipModule,
  ],
  templateUrl: './appointments-list.component.html',
  styleUrls: ['./appointments-list.component.scss']
})
export class AppointmentsListComponent implements AfterViewInit, OnInit {
  displayedColumns: string[] = [
    'date', 'startTime', 'endTime', 'location', 'contact', 'language', 'referralType', 'requestedHours', 'actualHours', 'paymentStatus', 'status'
  ];
  dataSource = new MatTableDataSource<Appointment>();
  @ViewChild('upcomingSort') upcomingSort!: MatSort;
  @ViewChild('pastSort') pastSort!: MatSort;

  upcomingFilter: string = 'all';
  upcomingStatusFilter: string = 'all';
  upcomingLocationFilter: string = 'all';
  pastStatusFilter: string = 'all';
  pastTimeFilter: string = 'all';
  pastLocationFilter: string = 'all';
  upcomingAppointments: Appointment[] = [];
  pastAppointments: Appointment[] = [];
  upcomingDataSource = new MatTableDataSource<Appointment>();
  pastDataSource = new MatTableDataSource<Appointment>();
  appointments$: Observable<Appointment[]>;
  locations: Location[] = [];
  selectedTabIndex = 0;

  constructor(
    private appointmentService: AppointmentService,
    private router: Router,
    private dialog: MatDialog,
    private excelService: ExcelExportService,
    private route: ActivatedRoute,
    private locationService: LocationService
  ) {
    this.appointments$ = this.appointmentService.getAppointments();
    this.appointments$.subscribe(appointments => {
      this.filterAppointments(appointments);
    });
  }

  ngAfterViewInit() {
    // Set up sorting for upcoming appointments
    this.upcomingDataSource.sort = this.upcomingSort;
    this.upcomingDataSource.sortingDataAccessor = this.getSortingDataAccessor();
    
    // Set up sorting for past appointments
    this.pastDataSource.sort = this.pastSort;
    this.pastDataSource.sortingDataAccessor = this.getSortingDataAccessor();
  }

  private getSortingDataAccessor(): (item: Appointment, property: string) => string | number {
    return (item: Appointment, property: string) => {
      switch (property) {
        case 'date':
        case 'day':
          return item.date instanceof Date ? item.date.getTime() : new Date(item.date).getTime();
        case 'startTime':
          return item.startTime || '';
        case 'endTime':
          return item.endTime || '';
        case 'location':
          return item.locationId || '';
        case 'jobType':
          return item.jobType || '';
        case 'contact':
          return item.contactId || '';
        case 'language':
          return item.language || '';
        case 'referralType':
          return item.referralType || '';
        case 'requestedHours':
          return item.requestedHours || 0;
        case 'actualHours':
          return item.actualHoursWorked ?? 0;
        case 'paymentStatus':
          return item.paymentStatus ?? '';
        case 'status':
          return item.status || '';
        default:
          return '';
      }
    };
  }

  ngOnInit(): void {
    // Check for tab query parameter
    this.route.queryParams.subscribe(params => {
      if (params['tab'] === 'past') {
        this.selectedTabIndex = 1; // Switch to Past tab
      } else {
        this.selectedTabIndex = 0; // Upcoming tab
      }
    });
    this.appointments$.subscribe(appointments => {
      this.filterAppointments(appointments);
    });
    // Load locations for filter dropdown
    this.locationService.getLocations().subscribe(locations => {
      this.locations = locations;
    });
  }

  filterAppointments(appointments: Appointment[]): void {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let upcoming = appointments.filter(a => new Date(a.date) >= today);
    let past = appointments.filter(a => new Date(a.date) < today);
    if (this.upcomingStatusFilter && this.upcomingStatusFilter !== 'all') {
      upcoming = upcoming.filter(a => a.status === this.upcomingStatusFilter);
    }
    if (this.upcomingLocationFilter && this.upcomingLocationFilter !== 'all') {
      upcoming = upcoming.filter(a => a.locationId === this.upcomingLocationFilter);
    }
    this.upcomingAppointments = this.applyUpcomingFilter(upcoming);
    this.pastAppointments = this.applyPastFilters(past);
    this.upcomingDataSource.data = this.upcomingAppointments;
    this.pastDataSource.data = this.pastAppointments;
  }

  applyUpcomingFilter(appointments: Appointment[]): Appointment[] {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    const nextWeekStart = new Date(endOfWeek);
    nextWeekStart.setDate(endOfWeek.getDate() + 1);
    const nextWeekEnd = new Date(nextWeekStart);
    nextWeekEnd.setDate(nextWeekStart.getDate() + 6);
    const nextFourWeeksEnd = new Date(today);
    nextFourWeeksEnd.setDate(today.getDate() + 28);
    switch (this.upcomingFilter) {
      case 'thisWeek':
        return appointments.filter(a => {
          const d = new Date(a.date);
          return d >= startOfWeek && d <= endOfWeek;
        });
      case 'nextWeek':
        return appointments.filter(a => {
          const d = new Date(a.date);
          return d >= nextWeekStart && d <= nextWeekEnd;
        });
      case 'nextFourWeeks':
        return appointments.filter(a => {
          const d = new Date(a.date);
          return d >= today && d <= nextFourWeeksEnd;
        });
      default:
        return appointments;
    }
  }

  applyPastFilters(appointments: Appointment[]): Appointment[] {
    let filtered = appointments;
    if (this.pastStatusFilter !== 'all') {
      filtered = filtered.filter(a => a.status === this.pastStatusFilter);
    }
    if (this.pastLocationFilter !== 'all') {
      filtered = filtered.filter(a => a.locationId === this.pastLocationFilter);
    }
    const today = new Date();
    const thisMonth = today.getMonth();
    const thisYear = today.getFullYear();
    const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
    const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;
    switch (this.pastTimeFilter) {
      case 'thisMonth':
        filtered = filtered.filter(a => {
          const d = new Date(a.date);
          return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
        });
        break;
      case 'lastMonth':
        filtered = filtered.filter(a => {
          const d = new Date(a.date);
          return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
        });
        break;
    }
    return filtered;
  }

  onUpcomingFilterChange(): void {
    this.appointments$.pipe(take(1)).subscribe(appointments => {
      this.filterAppointments(appointments);
    });
  }

  onPastFilterChange(): void {
    this.appointments$.pipe(take(1)).subscribe(appointments => {
      this.filterAppointments(appointments);
    });
  }

  editAppointment(appointment: Appointment): void {
    this.router.navigate(['/appointments/edit', appointment.id]);
  }

  cancelAppointment(appointment: Appointment): void {
    const dialogRef = this.dialog.open(CancelAppointmentDialogComponent, {
      width: '400px',
      data: { appointment }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.appointmentService.updateAppointment(result);
      }
    });
  }

  completeAppointment(appointment: Appointment): void {
    // Navigate to the edit form with a query parameter to indicate completion mode
    this.router.navigate(['/appointments/edit', appointment.id], {
      queryParams: { complete: 'true' }
    });
  }

  exportUpcomingToExcel(): void {
    const data = this.upcomingAppointments.map(a => ({
      'Date': a.date,
      'Start Time': a.startTime,
      'End Time': a.endTime,
      'Location': a.locationId,
      'Job Type': a.jobType || '',
      'Contact': a.contactId,
      'Language': a.language,
      'Referral Type': a.referralType,
      'Requested Hours': a.requestedHours,
      'Status': a.status
    }));
    this.excelService.exportToExcel(data, 'Upcoming_Appointments', 'Upcoming');
  }

  exportPastToExcel(): void {
    const data = this.pastAppointments.map(a => ({
      'Date': a.date,
      'Start Time': a.startTime,
      'End Time': a.endTime,
      'Location': a.locationId,
      'Job Type': a.jobType || '',
      'Contact': a.contactId,
      'Language': a.language,
      'Referral Type': a.referralType,
      'Requested Hours': a.requestedHours,
      'Actual Hours': a.actualHoursWorked || '',
      'Payment Status': a.paymentStatus || '',
      'Status': a.status
    }));
    this.excelService.exportToExcel(data, 'Past_Appointments', 'Past');
  }
}
