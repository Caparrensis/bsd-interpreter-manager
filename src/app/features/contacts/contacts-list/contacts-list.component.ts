import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDeleteDialogComponent } from '../../../shared/confirm-delete-dialog.component';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { ContactService } from '../../../core/services/contact.service';
import { Contact } from '../../../core/models/contact.model';
import { Observable } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ExcelExportService } from '../../../core/services/excel-export.service';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-contacts-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule
  ],
  templateUrl: './contacts-list.component.html',
  styleUrls: ['./contacts-list.component.scss']
})
export class ContactsListComponent implements OnInit {
  contacts$: Observable<Contact[]>;
  contacts: Contact[] = [];

  constructor(
    private contactService: ContactService,
    private router: Router,
    private excelService: ExcelExportService,
    private dialog: MatDialog
  ) {
    this.contacts$ = this.contactService.getContacts();
  }

  ngOnInit(): void {
    this.contactService.getContacts().subscribe(contacts => {
      this.contacts = contacts;
    });
  }

  editContact(contact: Contact): void {
    this.router.navigate(['/contacts/edit', contact.id]);
  }

  deleteContact(contact: Contact) {
    const dialogRef = this.dialog.open(ConfirmDeleteDialogComponent, {
      data: { type: 'Contact' },
      width: '350px'
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.contactService.deleteContact(contact.id);
        this.router.navigate(['/contacts']);
      }
    });
  }

  exportToExcel(): void {
    const data = this.contacts.map(c => ({
      'First Name': c.firstName,
      'Last Name': c.lastName,
      'Email': c.email,
      'Phone': c.phone || ''
    }));
    this.excelService.exportToExcel(data, 'Contacts', 'Contacts');
  }
}
