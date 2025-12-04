import { Contact } from '../app/core/models/contact.model';
import { Location } from '../app/core/models/location.model';
import { Appointment } from '../app/core/models/appointment.model';
import { JobType } from '../app/core/models/job-type.model';

/**
 * Mock test data for contacts
 */
export const mockContacts: Contact[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '555-0101',
    mobilePhone: '555-0102',
    title: 'Manager',
    comments: 'Primary contact',
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@example.com',
    phone: '555-0201',
    mobilePhone: '555-0202',
    title: 'Director',
    comments: '',
  },
  {
    id: '3',
    firstName: 'Bob',
    lastName: 'Johnson',
    email: 'bob.johnson@example.com',
    phone: null,
    mobilePhone: '555-0301',
    title: 'Coordinator',
  },
];

/**
 * Mock test data for locations
 */
export const mockLocations: Location[] = [
  {
    id: '1',
    name: 'Main Office High School',
    type: 'High School',
    address: '123 Main St, Springfield, IL 62701',
    phone: '555-1000',
    googleMapsUrl: 'https://maps.google.com/?q=123+Main+St',
    notes: 'Main location',
  },
  {
    id: '2',
    name: 'Branch Office Elementary',
    type: 'Elementary School',
    address: '456 Oak Ave, Chicago, IL 60601',
    phone: '555-2000',
    googleMapsUrl: 'https://maps.google.com/?q=456+Oak+Ave',
    notes: 'Branch location',
  },
];

/**
 * Mock test data for job types
 */
export const mockJobTypes: JobType[] = [
  {
    id: '1',
    name: 'Medical Interpretation',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Legal Interpretation',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: '3',
    name: 'Educational Interpretation',
    isActive: false,
    createdAt: new Date('2024-01-01'),
  },
];

/**
 * Mock test data for appointments
 */
export const mockAppointments: Appointment[] = [
  {
    id: '1',
    date: new Date('2024-01-15'),
    startTime: '09:00',
    endTime: '11:00',
    requestedHours: 2,
    actualStartTime: null,
    actualEndTime: null,
    actualHoursWorked: null,
    locationId: 'Main Office',
    jobType: 'Medical Interpretation',
    contactId: 'John Doe',
    language: 'Spanish',
    referralType: 'From Pool',
    comments: 'Regular appointment',
    status: 'Scheduled',
    completionDateTime: null,
    hourlyRate: 35,
    cancelledBy: null,
    cancellationTimestamp: null,
    hoursNotice: null,
    isBillable: null,
    cancellationReason: null,
    paymentStatus: null,
    paymentDate: null,
    disputeNotes: null,
    attachedFiles: [],
  },
  {
    id: '2',
    date: new Date('2024-01-10'),
    startTime: '14:00',
    endTime: '16:00',
    requestedHours: 2,
    actualStartTime: '14:00',
    actualEndTime: '16:15',
    actualHoursWorked: 3,
    locationId: 'Branch Office',
    jobType: 'Legal Interpretation',
    contactId: 'Jane Smith',
    language: 'French',
    referralType: 'Individual',
    comments: 'Completed appointment',
    status: 'Completed',
    completionDateTime: new Date('2024-01-10T16:15:00'),
    hourlyRate: 40,
    cancelledBy: null,
    cancellationTimestamp: null,
    hoursNotice: null,
    isBillable: true,
    cancellationReason: null,
    paymentStatus: 'Paid',
    paymentDate: new Date('2024-01-15'),
    disputeNotes: null,
    attachedFiles: [
      {
        url: 'https://example.com/file1.pdf',
        name: 'contract.pdf',
        type: 'Signed Form',
        id: 'file1',
      },
    ],
  },
];

/**
 * Helper to create a mock contact
 */
export function createMockContact(overrides?: Partial<Contact>): Contact {
  return {
    id: 'mock-id',
    firstName: 'Test',
    lastName: 'User',
    email: 'test@example.com',
    phone: '555-0000',
    mobilePhone: '555-0001',
    title: 'Test Title',
    comments: 'Test comments',
    ...overrides,
  };
}

/**
 * Helper to create a mock location
 */
export function createMockLocation(overrides?: Partial<Location>): Location {
  return {
    id: 'mock-id',
    name: 'Test Location',
    type: 'High School',
    address: '123 Test St',
    phone: '555-0000',
    googleMapsUrl: 'https://maps.google.com/?q=123+Test+St',
    notes: 'Test location notes',
    ...overrides,
  };
}

/**
 * Helper to create a mock job type
 */
export function createMockJobType(overrides?: Partial<JobType>): JobType {
  return {
    id: 'mock-id',
    name: 'Test Job Type',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    ...overrides,
  };
}

/**
 * Helper to create a mock appointment
 */
export function createMockAppointment(overrides?: Partial<Appointment>): Appointment {
  return {
    id: 'mock-id',
    date: new Date('2024-01-15'),
    startTime: '09:00',
    endTime: '11:00',
    requestedHours: 2,
    actualStartTime: null,
    actualEndTime: null,
    actualHoursWorked: null,
    locationId: 'Test Location',
    jobType: 'Test Job Type',
    contactId: 'Test Contact',
    language: 'Spanish',
    referralType: 'From Pool',
    comments: 'Test comments',
    status: 'Scheduled',
    completionDateTime: null,
    hourlyRate: 35,
    cancelledBy: null,
    cancellationTimestamp: null,
    hoursNotice: null,
    isBillable: null,
    cancellationReason: null,
    paymentStatus: null,
    paymentDate: null,
    disputeNotes: null,
    attachedFiles: [],
    ...overrides,
  };
}
