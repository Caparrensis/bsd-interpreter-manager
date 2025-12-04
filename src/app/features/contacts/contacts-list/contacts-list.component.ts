import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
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
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatSortModule, MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-contacts-list',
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
  templateUrl: './contacts-list.component.html',
  styleUrls: ['./contacts-list.component.scss']
})
export class ContactsListComponent implements OnInit, AfterViewInit {
  @ViewChild(MatSort, { static: false }) sort!: MatSort;
  displayedColumns: string[] = ['name', 'email', 'phone', 'title', 'actions'];
  dataSource = new MatTableDataSource<Contact>();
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
      this.dataSource.data = contacts;
      // Setup sort after data loads and view updates
      setTimeout(() => this.setupSort(), 0);
    });
  }

  ngAfterViewInit(): void {
    this.setupSort();
  }

  private setupSort(): void {
    if (this.sort) {
      // Set sortingDataAccessor BEFORE assigning sort
      this.dataSource.sortingDataAccessor = (item: Contact, property: string) => {
        switch (property) {
          case 'name': return `${item.firstName} ${item.lastName}`.toLowerCase();
          case 'email': return (item.email || '').toLowerCase();
          case 'phone': return item.phone || '';
          case 'title': return (item.title || '').toLowerCase();
          default: return '';
        }
      };
      this.dataSource.sort = this.sort;
    }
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
