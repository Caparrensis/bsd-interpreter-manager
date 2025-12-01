import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData, doc, addDoc, updateDoc, deleteDoc, query, orderBy } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { JobType } from '../models/job-type.model';

@Injectable({
  providedIn: 'root'
})
export class JobTypeService {
  private collectionName = 'jobTypes';

  constructor(private firestore: Firestore) {}

  getJobTypes(): Observable<JobType[]> {
    const jobTypesRef = collection(this.firestore, this.collectionName);
    const q = query(jobTypesRef, orderBy('name'));
    return collectionData(q, { idField: 'id' }) as Observable<JobType[]>;
  }

  getActiveJobTypes(): Observable<JobType[]> {
    const jobTypesRef = collection(this.firestore, this.collectionName);
    return collectionData(jobTypesRef, { idField: 'id' }) as Observable<JobType[]>;
  }

  addJobType(name: string): Promise<any> {
    const jobTypesRef = collection(this.firestore, this.collectionName);
    return addDoc(jobTypesRef, {
      name: name.trim(),
      isActive: true,
      createdAt: new Date()
    });
  }

  updateJobType(id: string, name: string): Promise<void> {
    const docRef = doc(this.firestore, this.collectionName, id);
    return updateDoc(docRef, { name: name.trim() });
  }

  deactivateJobType(id: string): Promise<void> {
    const docRef = doc(this.firestore, this.collectionName, id);
    return updateDoc(docRef, { isActive: false });
  }

  reactivateJobType(id: string): Promise<void> {
    const docRef = doc(this.firestore, this.collectionName, id);
    return updateDoc(docRef, { isActive: true });
  }

  deleteJobType(id: string): Promise<void> {
    const docRef = doc(this.firestore, this.collectionName, id);
    return deleteDoc(docRef);
  }
}
