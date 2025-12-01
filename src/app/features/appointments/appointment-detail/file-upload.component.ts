import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss']
})
export class FileUploadComponent {
  @Output() fileAttached = new EventEmitter<string>();
  maxFileSizeMB = 10;

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (file.size > this.maxFileSizeMB * 1024 * 1024) {
        alert('File size exceeds 10 MB limit.');
        return;
      }
      // Simulate upload and return a local URL (replace with real upload in production)
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          this.fileAttached.emit(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  }
}
