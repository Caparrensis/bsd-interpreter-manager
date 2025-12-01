import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HotTableModule, HotTableRegisterer } from '@handsontable/angular';
import { registerAllModules } from 'handsontable/registry';
import Handsontable from 'handsontable';
import { LocationService } from '../../../core/services/location.service';
import { Location } from '../../../core/models/location.model';

// Register Handsontable modules
registerAllModules();

@Component({
  selector: 'app-locations-bulk-upload',
  standalone: true,
  imports: [
    CommonModule,
    // RouterLink removed
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    HotTableModule
  ],
  templateUrl: './locations-bulk-upload.component.html',
  styleUrls: ['./locations-bulk-upload.component.scss']
})
export class LocationsBulkUploadComponent implements OnInit {
  hotSettings: Handsontable.GridSettings;
  dataset: any[] = [];
  
  // Valid location types for validation
  validTypes = ['High School', 'Middle School', 'Elementary School', 'District Office', 'Choice School', 'Other'];

  constructor(
    private locationService: LocationService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    // Initialize with 10 empty rows
    this.dataset = Array(10).fill(null).map(() => ({
      name: '',
      type: '',
      address: '',
      phone: '',
      googleMapsUrl: '',
      notes: ''
    }));

    this.hotSettings = {
      colHeaders: ['Name*', 'Type*', 'Address', 'Phone', 'Google Maps Link', 'Notes'],
      columns: [
        { data: 'name', type: 'text', width: 200 },
        { 
          data: 'type', 
          type: 'dropdown',
          source: this.validTypes,
          width: 150
        },
        { data: 'address', type: 'text', width: 250 },
        { data: 'phone', type: 'text', width: 150 },
        { data: 'googleMapsUrl', type: 'text', width: 200 },
        { data: 'notes', type: 'text', width: 200 }
      ],
      rowHeaders: true,
      height: 400,
      licenseKey: 'non-commercial-and-evaluation',
      stretchH: 'all',
      minRows: 10,
      minSpareRows: 2,
      contextMenu: true,
      manualRowResize: true,
      manualColumnResize: true
    };
  }

  ngOnInit(): void {}

  validate(): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    const rowsWithData: any[] = [];

    this.dataset.forEach((row, index) => {
      // Skip completely empty rows
      if (!row.name && !row.type && !row.address) {
        return;
      }

      // Check required fields
      if (!row.name || row.name.trim() === '') {
        errors.push(`Row ${index + 1}: Name is required`);
      }

      if (!row.type || row.type.trim() === '') {
        errors.push(`Row ${index + 1}: Type is required`);
      } else if (!this.validTypes.includes(row.type)) {
        errors.push(`Row ${index + 1}: Invalid Type. Must be one of: ${this.validTypes.join(', ')}`);
      }

      if (row.name && row.type) {
        rowsWithData.push(row);
      }
    });

    return { valid: errors.length === 0 && rowsWithData.length > 0, errors };
  }

  validateAndSave(): void {
    const validation = this.validate();

    if (!validation.valid) {
      if (validation.errors.length > 0) {
        this.snackBar.open(validation.errors.join('\n'), 'Close', {
          duration: 8000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      } else {
        this.snackBar.open('Please enter at least one location', 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      }
      return;
    }

    // Get rows with data
    const locationsToAdd = this.dataset.filter(row => 
      row.name && row.name.trim() !== '' && 
      row.type && row.type.trim() !== ''
    );

    // Save each location
    let savedCount = 0;
    locationsToAdd.forEach(row => {
      const location: Partial<Location> = {
        name: row.name.trim(),
        type: row.type.trim(),
        address: row.address?.trim() || '',
        phone: row.phone?.trim() || '',
        googleMapsUrl: row.googleMapsUrl?.trim() || '',
        notes: row.notes?.trim() || ''
      };

      this.locationService.addLocation(location as Location);
      savedCount++;
    });

    this.snackBar.open(`Successfully added ${savedCount} locations!`, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });

    // Navigate back to locations list after a short delay
    setTimeout(() => {
      this.router.navigate(['/locations']);
    }, 1500);
  }

  cancel(): void {
    this.router.navigate(['/locations']);
  }
}
