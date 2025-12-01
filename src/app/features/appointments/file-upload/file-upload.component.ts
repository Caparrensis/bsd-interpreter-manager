import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from '@angular/fire/storage';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss']
})
export class FileUploadComponent {
  @Input() appointmentId!: string;
  @Output() fileUploaded = new EventEmitter<string>();
  @Output() fileDeleted = new EventEmitter<string>();

  uploadProgress$: Observable<number | undefined> | null = null;
  maxFileSize = 10 * 1024 * 1024; // 10MB
  selectedFile: File | null = null;
  isUploading = false;

  constructor() {}

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || !input.files.length) return;
    const file = input.files[0];
    if (file.size > this.maxFileSize) {
      alert('File size exceeds 10MB limit.');
      return;
    }
    this.selectedFile = file;
  }

  uploadFile() {
    if (!this.selectedFile || !this.appointmentId) return;
    this.isUploading = true;
    const storage = getStorage();
    const filePath = `appointments/${this.appointmentId}/${Date.now()}_${this.selectedFile.name}`;
    const storageRef = ref(storage, filePath);
    uploadBytes(storageRef, this.selectedFile).then(snapshot => {
      getDownloadURL(snapshot.ref).then(downloadURL => {
        this.fileUploaded.emit(downloadURL);
        this.selectedFile = null;
        this.isUploading = false;
      }).catch(error => {
        alert('Error getting download URL: ' + error.message);
        this.isUploading = false;
      });
    }).catch(error => {
      alert('Upload failed: ' + error.message);
      this.isUploading = false;
    });
  }

  deleteFile(fileUrl: string) {
    const storage = getStorage();
    const storageRef = ref(storage, fileUrl);
    deleteObject(storageRef).then(() => {
      this.fileDeleted.emit(fileUrl);
    }).catch(error => {
      alert('Delete failed: ' + error.message);
    });
  }
}
