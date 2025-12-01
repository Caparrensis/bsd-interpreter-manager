import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LocationService } from '../../../core/services/location.service';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Location } from '../../../core/models/location.model';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-location-form',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSnackBarModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './location-form.component.html',
  styleUrls: ['./location-form.component.scss']
})
export class LocationFormComponent {
    isLoading = true;
  @Input() location?: Location;
  model: Location = {
    id: '',
    name: '',
    type: 'High School',
    address: '',
    notes: '',
    googleMapsUrl: '',
    phone: ''
  };

  constructor(
    private locationService: LocationService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isLoading = true;
      this.locationService.getLocationById(id).subscribe({
        next: (location) => {
          if (location) {
            this.model = { ...location };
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
      if (this.location) {
        this.model = { ...this.location };
      }
    }
    }  

    cancel() {
      this.router.navigate(['/locations']);
    }

  showError(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      horizontalPosition: 'center',
      verticalPosition: 'top',
      panelClass: ['error-snackbar']
    });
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
    if (!this.model.name || this.model.name.trim() === '') {
      this.showError('Location name is required.');
      return;
    }
    if (this.model.id && this.model.id !== '') {
      this.locationService.updateLocation(this.model).then(() => {
        this.router.navigate(['/locations']);
      });
    } else {
      this.model.id = Date.now().toString();
      this.locationService.addLocation(this.model).then(() => {
        this.router.navigate(['/locations']);
      });
    }
  }
}
