


import { Routes } from '@angular/router';
import { ContactsListComponent } from './features/contacts/contacts-list/contacts-list.component';
import { ContactFormComponent } from './features/contacts/contact-form/contact-form.component';
import { LocationsListComponent } from './features/locations/locations-list/locations-list.component';
import { LocationFormComponent } from './features/locations/location-form/location-form.component';
import { AppointmentsListComponent } from './features/appointments/appointments-list/appointments-list.component';
import { AppointmentFormComponent } from './features/appointments/appointment-form/appointment-form.component';
import { AppointmentsBulkUploadComponent } from './features/appointments/appointments-bulk-upload/appointments-bulk-upload.component';
import { LocationsBulkUploadComponent } from './features/locations/locations-bulk-upload/locations-bulk-upload.component';
import { ContactsBulkUploadComponent } from './features/contacts/contacts-bulk-upload/contacts-bulk-upload.component';
import { JobTypesComponent } from './features/utilities/job-types/job-types.component';

export const routes: Routes = [
  { path: 'locations', component: LocationsListComponent },
  { path: 'locations/new', component: LocationFormComponent },
  { path: 'locations/bulk-upload', component: LocationsBulkUploadComponent },
  { path: 'locations/edit/:id', component: LocationFormComponent },
  
  { path: 'contacts', component: ContactsListComponent },
  { path: 'contacts/new', component: ContactFormComponent },
  { path: 'contacts/bulk-upload', component: ContactsBulkUploadComponent },
  { path: 'contacts/edit/:id', component: ContactFormComponent },
  
  { path: 'appointments', component: AppointmentsListComponent },
  { path: 'appointments/new', component: AppointmentFormComponent },
    { path: 'appointments/bulk-upload', component: AppointmentsBulkUploadComponent },
  { path: 'appointments/edit/:id', component: AppointmentFormComponent },
  // Utilities
  { path: 'utilities/job-types', component: JobTypesComponent },
  
  { path: '', redirectTo: 'appointments', pathMatch: 'full' }
];