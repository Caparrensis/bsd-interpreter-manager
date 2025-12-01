import { ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDeleteDialogComponent } from '../../../shared/confirm-delete-dialog.component';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { LocationService } from '../../../core/services/location.service';
import { Location } from '../../../core/models/location.model';
import { Observable } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { ExcelExportService } from '../../../core/services/excel-export.service';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-locations-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
    MatTableModule,
    MatSortModule
  ],
  templateUrl: './locations-list.component.html',
  styleUrls: ['./locations-list.component.scss']
})
export class LocationsListComponent implements OnInit {
  @ViewChild(MatSort) sort!: MatSort;
  locations$: Observable<Location[]>;
  dataSource = new MatTableDataSource<Location>();

  constructor(
    private locationService: LocationService,
    private router: Router,
    private excelService: ExcelExportService,
    private dialog: MatDialog
  ) {
    this.locations$ = this.locationService.getLocations();
  }

  ngOnInit(): void {
    this.locationService.getLocations().subscribe(locations => {
      this.dataSource.data = locations;
      this.dataSource.sort = this.sort;
    });
  }

  editLocation(location: Location): void {
    this.router.navigate(['/locations/edit', location.id]);
  }

  deleteLocation(location: Location) {
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      data: { type: 'Location' },
      width: '350px'
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.locationService.deleteLocation(location.id);
        this.router.navigate(['/locations']);
      }
    });
  }

  exportToExcel(): void {
    const data = this.dataSource.data.map(l => ({
      'Name': l.name,
      'Type': l.type,
      'Address': l.address,
      'Google Maps URL': l.googleMapsUrl || ''
    }));
    this.excelService.exportToExcel(data, 'Locations', 'Locations');
  }
}
