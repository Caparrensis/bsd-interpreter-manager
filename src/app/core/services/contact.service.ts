
import { Injectable } from '@angular/core';
import { Contact } from '../models/contact.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { take } from 'rxjs/operators';
import { Firestore, collectionData, collection, addDoc, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';

@Injectable({ providedIn: 'root' })
export class ContactService {
    getContactById(id: string): Observable<Contact | undefined> {
      return this.getContacts().pipe(
        take(1),
        map((contacts: Contact[]) => contacts.find(c => c.id === id))
      );
    }
  private contactsCollection;

  constructor(private firestore: Firestore) {
    this.contactsCollection = collection(this.firestore, 'contacts');
  }

  getContacts(): Observable<Contact[]> {
    return collectionData(this.contactsCollection, { idField: 'id' }) as Observable<Contact[]>;
  }

  addContact(contact: Contact): Promise<void> {
    return addDoc(this.contactsCollection, contact).then(() => {});
  }

  updateContact(updated: Contact): Promise<void> {
    const contactRef = doc(this.firestore, `contacts/${updated.id}`);
    return updateDoc(contactRef, { ...updated });
  }

  deleteContact(id: string): Promise<void> {
    const contactRef = doc(this.firestore, `contacts/${id}`);
    return deleteDoc(contactRef);
  }
}
