import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../../core/services/contact.service';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Contact } from '../../../core/models/contact.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.scss']
})
export class ContactFormComponent {
    isLoading = true;
  @Input() contact?: Contact;
  model: Contact = {
    id: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: null
  };
  error: string = '';
  contacts: Contact[] = [];

  constructor(
    private contactService: ContactService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isLoading = true;
      this.contactService.getContactById(id).subscribe({
        next: (contact) => {
          if (contact) {
            this.model = { ...contact };
          }
          this.isLoading = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.isLoading = false;
          this.cdr.detectChanges();
        }
      });
    } else {
      this.isLoading = false;
      if (this.contact) {
        this.model = { ...this.contact };
      }
    }
    this.contactService.getContacts().subscribe((contacts: Contact[]) => {
      this.contacts = contacts;
    });
  }
  
    cancel() {
      this.router.navigate(['/contacts']);
    }

  validate(): boolean {
    this.error = '';
    if (!this.model.firstName || !this.model.lastName || !this.model.email ||
        !this.model.firstName.toString().trim() || !this.model.lastName.toString().trim() || !this.model.email.toString().trim()) {
      this.error = 'First name, last name, and email are required.';
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(this.model.email)) {
      this.error = 'Email format is invalid.';
      return false;
    }
    if (this.model.mobilePhone && !/^\+?[0-9\-\s]{7,}$/.test(this.model.mobilePhone)) {
      this.error = 'Mobile phone format is invalid.';
      return false;
    }
    // Check for duplicates
    const duplicate = this.contacts.find((c: Contact) =>
      c.email.trim().toLowerCase() === this.model.email.trim().toLowerCase() &&
      c.firstName.trim().toLowerCase() === this.model.firstName.trim().toLowerCase() &&
      c.lastName.trim().toLowerCase() === this.model.lastName.trim().toLowerCase() &&
      c.id !== this.model.id
    );
    if (duplicate) {
      this.error = 'A contact with this name and email already exists.';
      return false;
    }
    return true;
  }

  formatPhone(event: any): void {
    let input = event.target.value.replace(/\D/g, '');
    input = input.substring(0, 10);
    let formatted = '';
    if (input.length > 0) {
      formatted = '(' + input.substring(0, 3);
    }
    if (input.length >= 3) {
      formatted += ') - ' + input.substring(3, 6);
    }
    if (input.length >= 6) {
      formatted += ' - ' + input.substring(6, 10);
    }
    this.model.phone = formatted;
    event.target.value = formatted;
  }

  save() {
    if (!this.validate()) {
      return;
    }
    if (this.model.id && this.model.id !== '') {
      this.contactService.updateContact(this.model).then(() => {
        this.router.navigate(['/contacts']);
      });
    } else {
      this.model.id = Date.now().toString();
      this.contactService.addContact(this.model).then(() => {
        this.router.navigate(['/contacts']);
      });
    }
    this.error = '';
  }
}
