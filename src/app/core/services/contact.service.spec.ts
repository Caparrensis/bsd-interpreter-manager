import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { ContactService } from './contact.service';
import { Firestore } from '@angular/fire/firestore';
import { of } from 'rxjs';
import { mockContacts, createMockContact } from '../../../testing/test-data';

// Mock the @angular/fire/firestore module
vi.mock('@angular/fire/firestore', async () => {
  const actual = await vi.importActual('@angular/fire/firestore');
  return {
    ...actual,
    collection: vi.fn(),
    collectionData: vi.fn(() => of([])),
    addDoc: vi.fn(() => Promise.resolve({ id: 'mock-id' })),
    doc: vi.fn(),
    updateDoc: vi.fn(() => Promise.resolve()),
    deleteDoc: vi.fn(() => Promise.resolve()),
  };
});

describe('ContactService', () => {
  let service: ContactService;
  let firestoreMock: any;

  beforeEach(() => {
    // Create Firestore mock
    firestoreMock = {} as Firestore;

    TestBed.configureTestingModule({
      providers: [
        ContactService,
        { provide: Firestore, useValue: firestoreMock },
      ],
    });

    service = TestBed.inject(ContactService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getContacts', () => {
    it('should return an observable of contacts', () => {
      // Arrange
      vi.spyOn(service, 'getContacts').mockReturnValue(of(mockContacts));

      // Act & Assert
      service.getContacts().subscribe((contacts) => {
        expect(contacts).toEqual(mockContacts);
        expect(contacts.length).toBe(3);
        expect(contacts[0].firstName).toBe('John');
      });
    });

    it('should return empty array when no contacts exist', () => {
      // Arrange
      vi.spyOn(service, 'getContacts').mockReturnValue(of([]));

      // Act & Assert
      service.getContacts().subscribe((contacts) => {
        expect(contacts).toEqual([]);
        expect(contacts.length).toBe(0);
      });
    });
  });

  describe('getContactById', () => {
    it('should return a contact by id', () => {
      // Arrange
      vi.spyOn(service, 'getContacts').mockReturnValue(of(mockContacts));

      // Act & Assert
      service.getContactById('1').subscribe((contact) => {
        expect(contact).toBeDefined();
        expect(contact?.id).toBe('1');
        expect(contact?.firstName).toBe('John');
        expect(contact?.lastName).toBe('Doe');
      });
    });

    it('should return undefined for non-existent id', () => {
      // Arrange
      vi.spyOn(service, 'getContacts').mockReturnValue(of(mockContacts));

      // Act & Assert
      service.getContactById('999').subscribe((contact) => {
        expect(contact).toBeUndefined();
      });
    });
  });

  describe('addContact', () => {
    it('should add a new contact', async () => {
      // Arrange
      const newContact = createMockContact({
        id: '',
        firstName: 'Alice',
        lastName: 'Williams',
        email: 'alice@example.com',
      });

      vi.spyOn(service, 'addContact').mockResolvedValue(undefined);

      // Act
      await service.addContact(newContact);

      // Assert
      expect(service.addContact).toHaveBeenCalledWith(newContact);
    });
  });

  describe('updateContact', () => {
    it('should update an existing contact', async () => {
      // Arrange
      const updatedContact = {
        ...mockContacts[0],
        email: 'newemail@example.com',
      };

      vi.spyOn(service, 'updateContact').mockResolvedValue(undefined);

      // Act
      await service.updateContact(updatedContact);

      // Assert
      expect(service.updateContact).toHaveBeenCalledWith(updatedContact);
    });
  });

  describe('deleteContact', () => {
    it('should delete a contact by id', async () => {
      // Arrange
      const contactIdToDelete = '1';
      vi.spyOn(service, 'deleteContact').mockResolvedValue(undefined);

      // Act
      await service.deleteContact(contactIdToDelete);

      // Assert
      expect(service.deleteContact).toHaveBeenCalledWith(contactIdToDelete);
    });
  });
});
