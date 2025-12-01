import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HotTableModule } from '@handsontable/angular';
import { registerAllModules } from 'handsontable/registry';
import Handsontable from 'handsontable';
import { ContactService } from '../../../core/services/contact.service';
import { Contact } from '../../../core/models/contact.model';

// Register Handsontable modules
registerAllModules();

@Component({
  selector: 'app-contacts-bulk-upload',
  standalone: true,
  imports: [
    CommonModule,
    // RouterLink removed (not used)
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    HotTableModule
  ],
  templateUrl: './contacts-bulk-upload.component.html',
  styleUrls: ['./contacts-bulk-upload.component.scss']
})
export class ContactsBulkUploadComponent implements OnInit {
  hotSettings: Handsontable.GridSettings;
  dataset: any[] = [];

  constructor(
    private contactService: ContactService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    // Initialize with 10 empty rows
    this.dataset = Array(10).fill(null).map(() => ({
      firstName: '',
      lastName: '',
      email: '',
      phone: ''
    }));

    this.hotSettings = {
      colHeaders: ['First Name*', 'Last Name*', 'Email*', 'Phone'],
      columns: [
        { data: 'firstName', type: 'text', width: 150 },
        { data: 'lastName', type: 'text', width: 150 },
        { data: 'email', type: 'text', width: 250 },
        { data: 'phone', type: 'text', width: 150 }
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
      if (!row.firstName && !row.lastName && !row.email) {
        return;
      }

      // Check required fields
      if (!row.firstName || row.firstName.trim() === '') {
        errors.push(`Row ${index + 1}: First Name is required`);
      }

      if (!row.lastName || row.lastName.trim() === '') {
        errors.push(`Row ${index + 1}: Last Name is required`);
      }

      if (!row.email || row.email.trim() === '') {
        errors.push(`Row ${index + 1}: Email is required`);
      } else if (!this.isValidEmail(row.email)) {
        errors.push(`Row ${index + 1}: Invalid email format`);
      }

      if (row.firstName && row.lastName && row.email) {
        rowsWithData.push(row);
      }
    });

    return { valid: errors.length === 0 && rowsWithData.length > 0, errors };
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  }

  formatPhone(phone: string): string {
    if (!phone) return '';
    
    // Get only digits
    const digits = phone.replace(/\D/g, '').substring(0, 10);
    
    // Format as (###) - ### - ####
    if (digits.length >= 10) {
      return `(${digits.substring(0, 3)}) - ${digits.substring(3, 6)} - ${digits.substring(6, 10)}`;
    } else if (digits.length >= 6) {
      return `(${digits.substring(0, 3)}) - ${digits.substring(3, 6)} - ${digits.substring(6)}`;
    } else if (digits.length >= 3) {
      return `(${digits.substring(0, 3)}) - ${digits.substring(3)}`;
    }
    return digits;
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
        this.snackBar.open('Please enter at least one contact', 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      }
      return;
    }

    // Get rows with data
    const contactsToAdd = this.dataset.filter(row => 
      row.firstName && row.firstName.trim() !== '' && 
      row.lastName && row.lastName.trim() !== '' &&
      row.email && row.email.trim() !== ''
    );

    // Save each contact
    let savedCount = 0;
    contactsToAdd.forEach(row => {
      const contact: Partial<Contact> = {
        firstName: row.firstName.trim(),
        lastName: row.lastName.trim(),
        email: row.email.trim(),
        phone: this.formatPhone(row.phone)
      };

      this.contactService.addContact(contact as Contact);
      savedCount++;
    });

    this.snackBar.open(`Successfully added ${savedCount} contacts!`, 'Close', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });

    // Navigate back to contacts list after a short delay
    setTimeout(() => {
      this.router.navigate(['/contacts']);
    }, 1500);
  }

  cancel(): void {
    this.router.navigate(['/contacts']);
  }
}
