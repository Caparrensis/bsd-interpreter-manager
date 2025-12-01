export interface AttachedFile {
  url: string;
  id: string;
  name?: string;
  type?: string;
}

export interface Appointment {
  id: string;
  date: string | Date;
  startTime: string;
  endTime: string;
  requestedHours: number;
  locationId: string;
  jobType: string | null;
  contactId: string;
  language: string;
  referralType: string;
  status: string;
  comments: string;
  actualStartTime: string | null;
  actualEndTime: string | null;
  actualHoursWorked: number | null;
  completionDateTime: Date | null;
  hourlyRate: number | null;
  cancelledBy: string | null;
  cancellationTimestamp: Date | null;
  hoursNotice: number | null;
  isBillable: boolean | null;
  cancellationReason: string | null;
  paymentStatus: string | null;
  paymentDate: Date | null;
  disputeNotes: string | null;
  attachedFiles: AttachedFile[];
}