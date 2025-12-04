import { Component, OnInit, NgZone, ChangeDetectorRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { JobTypeService } from '../../../core/services/job-type.service';
import { JobType } from '../../../core/models/job-type.model';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';
import { ExcelExportService } from '../../../core/services/excel-export.service';

@Component({
  selector: 'app-job-types',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatSnackBarModule,
    MatDialogModule,
    MatTooltipModule,
    MatTableModule,
    MatSortModule
  ],
  templateUrl: './job-types.component.html',
  styleUrls: ['./job-types.component.scss']
})
export class JobTypesComponent implements OnInit, AfterViewInit {
    @ViewChild(MatSort, { static: false }) sort!: MatSort;
    displayedColumns: string[] = ['name', 'status', 'actions'];
    dataSource = new MatTableDataSource<JobType>();
    editingId: string | null = null;
    editingName: string = '';
    startEdit(jobType: JobType): void {
      this.editingId = jobType.id || null;
      this.editingName = jobType.name;
    }

    saveEdit(jobType: JobType): void {
      if (this.editingId && this.editingName.trim() && this.editingName !== jobType.name) {
        this.isLoading = true;
        this.jobTypeService.updateJobType(this.editingId, this.editingName.trim())
          .then(() => {
            this.snackBar.open('Job type updated', 'Close', { duration: 2000 });
            this.loadJobTypes();
          })
          .catch(() => {
            this.snackBar.open('Error updating job type', 'Close', { duration: 3000 });
          })
          .finally(() => {
            this.isLoading = false;
            this.cancelEdit();
          });
      } else {
        this.cancelEdit();
      }
    }

    cancelEdit(): void {
      this.editingId = null;
      this.editingName = '';
    }

    confirmDeactivate(jobType: JobType): void {
      // Implement deactivate logic or dialog here
      this.snackBar.open('Deactivate not implemented', 'Close', { duration: 2000 });
    }

    reactivate(jobType: JobType): void {
      // Implement reactivate logic here
      this.snackBar.open('Reactivate not implemented', 'Close', { duration: 2000 });
    }

    confirmDelete(jobType: JobType): void {
      this.deleteJobType(jobType);
    }
  jobTypes: JobType[] = [];
  newJobTypeName: string = '';
  isLoading: boolean = false;

  constructor(
    private jobTypeService: JobTypeService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef,
    private excelService: ExcelExportService
  ) {}

  ngAfterViewInit(): void {
    this.setupSort();
  }

  private setupSort(): void {
    if (this.sort) {
      // Set sortingDataAccessor BEFORE assigning sort
      this.dataSource.sortingDataAccessor = (item: JobType, property: string) => {
        switch (property) {
          case 'name': return item.name.toLowerCase();
          case 'status': return item.isActive ? 'Active' : 'Inactive';
          default: return '';
        }
      };
      this.dataSource.sort = this.sort;
    }
  }

  ngOnInit(): void {
    this.loadJobTypes();
  }

  loadJobTypes(): void {
    this.isLoading = true;
    this.jobTypeService.getJobTypes().subscribe({
      next: (jobTypes) => {
        console.log('JobTypes loaded:', jobTypes);
        this.ngZone.run(() => {
          this.jobTypes = jobTypes;
          this.dataSource.data = jobTypes;
          this.isLoading = false;
          this.cdr.detectChanges();
          // Setup sort after view updates
          setTimeout(() => this.setupSort(), 0);
        });
      },
      error: (err) => {
        console.error('Error loading job types:', err);
        this.ngZone.run(() => {
          this.isLoading = false;
          this.snackBar.open('Error loading job types', 'Close', { duration: 3000 });
        });
      }
    });
  }

  exportToExcel(): void {
    const data = this.jobTypes.map(jt => ({
      'Job Type': jt.name,
      'Status': jt.isActive ? 'Active' : 'Inactive'
    }));
    this.excelService.exportToExcel(data, 'Job_Types', 'Job Types');
  }

  addJobType(): void {
    const name = this.newJobTypeName.trim();
    if (!name) return;
    this.isLoading = true;
    this.jobTypeService.addJobType(name).then(() => {
      this.snackBar.open('Job type added', 'Close', { duration: 2000 });
      this.newJobTypeName = '';
      this.loadJobTypes();
    }).catch(() => {
      this.snackBar.open('Error adding job type', 'Close', { duration: 3000 });
    }).finally(() => {
      this.isLoading = false;
    });
  }

  editJobType(jobType: JobType): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Edit Job Type',
        message: `Edit job type name:`,
        inputValue: jobType.name,
        showInput: true
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result && result.inputValue && result.inputValue.trim() !== jobType.name) {
        this.isLoading = true;
        this.jobTypeService.updateJobType(jobType.id!, result.inputValue.trim())
          .then(() => {
            this.snackBar.open('Job type updated', 'Close', { duration: 2000 });
            this.loadJobTypes();
          })
          .catch(() => {
            this.snackBar.open('Error updating job type', 'Close', { duration: 3000 });
          })
          .finally(() => {
            this.isLoading = false;
          });
      }
    });
  }

  deleteJobType(jobType: JobType): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete Job Type',
        message: `Are you sure you want to delete "${jobType.name}"?`,
        confirmText: 'Delete',
        cancelText: 'Cancel'
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.isLoading = true;
        this.jobTypeService.deleteJobType(jobType.id!)
          .then(() => {
            this.snackBar.open('Job type deleted', 'Close', { duration: 2000 });
            this.loadJobTypes();
          })
          .catch(() => {
            this.snackBar.open('Error deleting job type', 'Close', { duration: 3000 });
          })
          .finally(() => {
            this.isLoading = false;
          });
      }
    });
  }
}