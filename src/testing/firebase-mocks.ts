import { Observable, of } from 'rxjs';

/**
 * Mock Firestore for testing
 */
export class MockFirestore {
  collection(path: string) {
    return new MockCollectionReference(path);
  }

  doc(path: string) {
    return new MockDocumentReference(path);
  }
}

export class MockCollectionReference {
  constructor(public path: string) {}
}

export class MockDocumentReference {
  constructor(public path: string) {}
}

/**
 * Mock Firebase Storage for testing
 */
export class MockStorage {
  ref(path: string) {
    return new MockStorageReference(path);
  }
}

export class MockStorageReference {
  constructor(public path: string) {}
}

/**
 * Helper to create mock Firestore data
 */
export function createMockFirestoreData<T>(data: T[]): Observable<T[]> {
  return of(data);
}

/**
 * Mock collectionData function
 */
export function mockCollectionData<T>(collection: any, options?: any): Observable<T[]> {
  return of([]);
}

/**
 * Mock addDoc function
 */
export async function mockAddDoc(collection: any, data: any): Promise<any> {
  return Promise.resolve({ id: 'mock-id' });
}

/**
 * Mock updateDoc function
 */
export async function mockUpdateDoc(docRef: any, data: any): Promise<void> {
  return Promise.resolve();
}

/**
 * Mock deleteDoc function
 */
export async function mockDeleteDoc(docRef: any): Promise<void> {
  return Promise.resolve();
}

/**
 * Mock doc function
 */
export function mockDoc(firestore: any, path: string): any {
  return new MockDocumentReference(path);
}

/**
 * Mock collection function
 */
export function mockCollection(firestore: any, path: string): any {
  return new MockCollectionReference(path);
}

/**
 * Mock getDownloadURL function
 */
export async function mockGetDownloadURL(ref: any): Promise<string> {
  return Promise.resolve('https://mock-url.com/file.pdf');
}

/**
 * Mock uploadBytes function
 */
export async function mockUploadBytes(ref: any, data: any): Promise<any> {
  return Promise.resolve({
    ref: ref,
    metadata: {},
  });
}

/**
 * Mock deleteObject function
 */
export async function mockDeleteObject(ref: any): Promise<void> {
  return Promise.resolve();
}
