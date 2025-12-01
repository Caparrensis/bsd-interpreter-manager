
import { Injectable } from '@angular/core';
import { Firestore, collectionData, collection, addDoc, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Appointment } from '../models/appointment.model';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from '@angular/fire/storage';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private appointmentsCollection;

  constructor(private firestore: Firestore) {
    this.appointmentsCollection = collection(this.firestore, 'appointments');
  }

  /**
   * Uploads a file to Firebase Storage and returns an observable of the download URL.
   */
  uploadFile(appointmentId: string, file: File): Observable<string> {
    const storage = getStorage();
    const filePath = `appointments/${appointmentId}/${Date.now()}_${file.name}`;
    const storageRef = ref(storage, filePath);
    return new Observable<string>(observer => {
      uploadBytes(storageRef, file).then(snapshot => {
        getDownloadURL(snapshot.ref).then(downloadURL => {
          observer.next(downloadURL);
          observer.complete();
        }).catch(error => observer.error(error));
      }).catch(error => observer.error(error));
    });
  }

  /**
   * Deletes a file from Firebase Storage.
   */
  deleteFile(appointmentId: string, fileUrl: string): Promise<void> {
    const storage = getStorage();
    const storageRef = ref(storage, fileUrl);
    return deleteObject(storageRef);
  }

  /**
   * Adds a file URL to the attachedFiles array of an appointment.
   */
  async addFileToAppointment(appointmentId: string, fileUrl: string): Promise<void> {
    const appointmentRef = doc(this.firestore, `appointments/${appointmentId}`);
    // Get current attachedFiles
    const appointmentSnap = await this.getAppointmentById(appointmentId).pipe(take(1)).toPromise();
    const attachedFiles = appointmentSnap?.attachedFiles || [];
    const updatedFiles = [...attachedFiles, fileUrl];
    return updateDoc(appointmentRef, { attachedFiles: updatedFiles });
  }

  /**
   * Removes a file URL from the attachedFiles array of an appointment.
   */
  async removeFileFromAppointment(appointmentId: string, fileUrl: string): Promise<void> {
    const appointmentRef = doc(this.firestore, `appointments/${appointmentId}`);
    const appointmentSnap = await this.getAppointmentById(appointmentId).pipe(take(1)).toPromise();
    const attachedFiles = appointmentSnap?.attachedFiles || [];
    const updatedFiles = attachedFiles.filter((file: any) => {
      if (typeof file === 'string') {
        return file !== fileUrl;
      } else {
        return file.url !== fileUrl;
      }
    });
    return updateDoc(appointmentRef, { attachedFiles: updatedFiles });
  }

  getAppointmentById(id: string): Observable<Appointment | undefined> {
    return this.getAppointments().pipe(
      take(1),
      map((appointments: Appointment[]) => {
        const found = appointments.find(a => a.id === id);
        return found;
      })
    );
  }

  getAppointments(): Observable<Appointment[]> {
    return collectionData(this.appointmentsCollection, { idField: 'id' }).pipe(
      map((appointments: any[]) => {
        const sorted = appointments.sort((a, b) => {
          const dateA = a.date && typeof a.date.toDate === 'function' ? a.date.toDate() : a.date;
          const dateB = b.date && typeof b.date.toDate === 'function' ? b.date.toDate() : b.date;
          return new Date(dateA).getTime() - new Date(dateB).getTime();
        });
        return sorted.map(a => ({
          ...a,
          date: a.date && typeof a.date.toDate === 'function' ? a.date.toDate() : a.date,
          completionDateTime: a.completionDateTime && typeof a.completionDateTime.toDate === 'function' ? a.completionDateTime.toDate() : a.completionDateTime,
          cancellationTimestamp: a.cancellationTimestamp && typeof a.cancellationTimestamp.toDate === 'function' ? a.cancellationTimestamp.toDate() : a.cancellationTimestamp,
          paymentDate: a.paymentDate && typeof a.paymentDate.toDate === 'function' ? a.paymentDate.toDate() : a.paymentDate
        }));
      })
    );
  }

  addAppointment(appointment: Appointment): Promise<void> {
    const sanitized = this.sanitizeAppointment(appointment);
    // Ensure date is a Date object
    if (typeof sanitized.date === 'string') {
      sanitized.date = new Date(sanitized.date);
    }
    return addDoc(this.appointmentsCollection, sanitized).then(() => {});
  }

  updateAppointment(updated: Appointment): Promise<void> {
    const appointmentRef = doc(this.firestore, `appointments/${updated.id}`);
    const sanitized = this.sanitizeAppointment(updated);
    // Ensure date is a Date object
    if (typeof sanitized.date === 'string') {
      sanitized.date = new Date(sanitized.date);
    }
    return updateDoc(appointmentRef, sanitized);
  }

  cancelAppointment(id: string, reason?: string): Promise<void> {
    const appointmentRef = doc(this.firestore, `appointments/${id}`);
    // Default to 'Cancelled by BSD' if no other logic is provided
    return updateDoc(appointmentRef, { status: 'Cancelled by BSD', cancellationReason: reason });
  }

  /**
   * Deletes an appointment from Firestore by id.
   */
  deleteAppointment(id: string): Promise<void> {
    const appointmentRef = doc(this.firestore, `appointments/${id}`);
    return deleteDoc(appointmentRef);
  }

  // Utility to remove undefined fields from appointment object
  private sanitizeAppointment(appointment: any): any {
    const sanitized: any = {};
    Object.keys(appointment).forEach(key => {
      sanitized[key] = appointment[key] === undefined ? null : appointment[key];
    });
    return sanitized;
  }
}
