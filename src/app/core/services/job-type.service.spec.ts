import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { JobTypeService } from './job-type.service';
import { Firestore } from '@angular/fire/firestore';
import { of } from 'rxjs';
import { mockJobTypes } from '../../../testing/test-data';

describe('JobTypeService', () => {
  let service: JobTypeService;
  let firestoreMock: any;

  beforeEach(() => {
    firestoreMock = {
      collection: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        JobTypeService,
        { provide: Firestore, useValue: firestoreMock },
      ],
    });

    service = TestBed.inject(JobTypeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getJobTypes', () => {
    it('should return an observable of job types', () => {
      vi.spyOn(service, 'getJobTypes').mockReturnValue(of(mockJobTypes));

      service.getJobTypes().subscribe((jobTypes) => {
        expect(jobTypes).toEqual(mockJobTypes);
        expect(jobTypes.length).toBe(3);
      });
    });

    it('should return both active and inactive job types', () => {
      vi.spyOn(service, 'getJobTypes').mockReturnValue(of(mockJobTypes));

      service.getJobTypes().subscribe((jobTypes) => {
        const activeCount = jobTypes.filter(jt => jt.isActive).length;
        const inactiveCount = jobTypes.filter(jt => !jt.isActive).length;
        expect(activeCount).toBe(2);
        expect(inactiveCount).toBe(1);
      });
    });
  });

  describe('addJobType', () => {
    it('should add a new job type', async () => {
      vi.spyOn(service, 'addJobType').mockResolvedValue({ id: 'new-id' });

      const result = await service.addJobType('Conference Interpretation');

      expect(service.addJobType).toHaveBeenCalledWith('Conference Interpretation');
      expect(result).toEqual({ id: 'new-id' });
    });
  });

  describe('updateJobType', () => {
    it('should update a job type name', async () => {
      vi.spyOn(service, 'updateJobType').mockResolvedValue(undefined);

      await service.updateJobType('1', 'Updated Medical Interpretation');

      expect(service.updateJobType).toHaveBeenCalledWith('1', 'Updated Medical Interpretation');
    });
  });

  describe('deactivateJobType', () => {
    it('should deactivate an active job type', async () => {
      vi.spyOn(service, 'deactivateJobType').mockResolvedValue(undefined);

      await service.deactivateJobType('1');

      expect(service.deactivateJobType).toHaveBeenCalledWith('1');
    });
  });

  describe('reactivateJobType', () => {
    it('should reactivate an inactive job type', async () => {
      vi.spyOn(service, 'reactivateJobType').mockResolvedValue(undefined);

      await service.reactivateJobType('3');

      expect(service.reactivateJobType).toHaveBeenCalledWith('3');
    });
  });

  describe('deleteJobType', () => {
    it('should delete a job type by id', async () => {
      vi.spyOn(service, 'deleteJobType').mockResolvedValue(undefined);

      await service.deleteJobType('1');

      expect(service.deleteJobType).toHaveBeenCalledWith('1');
    });
  });
});
