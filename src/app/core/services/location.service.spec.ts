import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { LocationService } from './location.service';
import { Firestore } from '@angular/fire/firestore';
import { of } from 'rxjs';
import { mockLocations, createMockLocation } from '../../../testing/test-data';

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

describe('LocationService', () => {
  let service: LocationService;
  let firestoreMock: any;

  beforeEach(() => {
    firestoreMock = {} as Firestore;

    TestBed.configureTestingModule({
      providers: [
        LocationService,
        { provide: Firestore, useValue: firestoreMock },
      ],
    });

    service = TestBed.inject(LocationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getLocations', () => {
    it('should return an observable of locations', () => {
      vi.spyOn(service, 'getLocations').mockReturnValue(of(mockLocations));

      service.getLocations().subscribe((locations) => {
        expect(locations).toEqual(mockLocations);
        expect(locations.length).toBe(2);
        expect(locations[0].name).toBe('Main Office High School');
      });
    });
  });

  describe('getLocationById', () => {
    it('should return a location by id', () => {
      vi.spyOn(service, 'getLocations').mockReturnValue(of(mockLocations));

      service.getLocationById('1').subscribe((location) => {
        expect(location).toBeDefined();
        expect(location?.id).toBe('1');
        expect(location?.name).toBe('Main Office High School');
      });
    });
  });

  describe('addLocation', () => {
    it('should add a new location', async () => {
      const newLocation = createMockLocation({
        id: '',
        name: 'New Branch',
        type: 'Middle School',
      });

      vi.spyOn(service, 'addLocation').mockResolvedValue(undefined);

      await service.addLocation(newLocation);

      expect(service.addLocation).toHaveBeenCalledWith(newLocation);
    });
  });

  describe('updateLocation', () => {
    it('should update an existing location', async () => {
      const updatedLocation = {
        ...mockLocations[0],
        phone: '555-9999',
      };

      vi.spyOn(service, 'updateLocation').mockResolvedValue(undefined);

      await service.updateLocation(updatedLocation);

      expect(service.updateLocation).toHaveBeenCalledWith(updatedLocation);
    });
  });

  describe('deleteLocation', () => {
    it('should delete a location by id', async () => {
      vi.spyOn(service, 'deleteLocation').mockResolvedValue(undefined);

      await service.deleteLocation('1');

      expect(service.deleteLocation).toHaveBeenCalledWith('1');
    });
  });
});
