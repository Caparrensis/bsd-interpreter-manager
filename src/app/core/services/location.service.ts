import { Injectable } from '@angular/core';
import { Firestore, collectionData, collection, addDoc, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Location } from '../models/location.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { take } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class LocationService {
    getLocationById(id: string): Observable<Location | undefined> {
      return this.getLocations().pipe(
        take(1),
        map((locations: Location[]) => locations.find(l => l.id === id))
      );
    }
  private locationsCollection;

  constructor(private firestore: Firestore) {
    this.locationsCollection = collection(this.firestore, 'locations');
  }

  getLocations(): Observable<Location[]> {
    return collectionData(this.locationsCollection, { idField: 'id' }) as Observable<Location[]>;
  }

  addLocation(location: Location): Promise<void> {
    return addDoc(this.locationsCollection, location).then(() => {});
  }

  updateLocation(updated: Location): Promise<void> {
    const locationRef = doc(this.firestore, `locations/${updated.id}`);
    return updateDoc(locationRef, { ...updated });
  }

  deleteLocation(id: string): Promise<void> {
    const locationRef = doc(this.firestore, `locations/${id}`);
    return deleteDoc(locationRef);
  }
}
