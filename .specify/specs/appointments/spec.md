# Feature Specification: Appointments Management

**Feature Branch**: `[appointments-management]`  
**Created**: November 27, 2025  
**Updated**: December 1, 2025  
**Status**: Implemented ✅  
**Input**: User description: "Manage appointments with date, time, duration, location, contact, language, referral type, comments, status, cancellation tracking, and completion tracking"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Create New Appointment (Priority: P1)

As a user, I want to create a new appointment with all required details (date, start/end time, duration, location, contact, language, referral type, comments), so I can track my interpretation jobs.

**Why this priority**: Core workflow; appointments are the foundation of the app.

**Independent Test**: Can be fully tested by creating an appointment and verifying it appears in the list and calendar views.

**Acceptance Scenarios**:

1. **Given** the appointment form, **When** the user enters valid details and submits, **Then** the new appointment is saved and listed.
2. **Given** the appointment form, **When** the user omits required fields, **Then** validation errors are shown and appointment is not saved.

---

### User Story 2 - Edit Appointment Details (Priority: P2)

As a user, I want to edit appointment details, so I can update information as needed.

**Why this priority**: Ensures accuracy and flexibility in scheduling.

**Independent Test**: Can be fully tested by editing an appointment and verifying changes are reflected in the list and calendar.

**Acceptance Scenarios**:

1. **Given** an appointment in the list, **When** the user edits its details, **Then** the updated information is saved and displayed.

---

### User Story 3 - Cancel Appointment (Priority: P3)

As a user, I want to cancel appointments, track who cancelled, and record cancellation details, so I can manage billable cancellations and maintain accurate records.

**Why this priority**: Required for billing and dispute resolution.

**Independent Test**: Can be fully tested by cancelling an appointment and verifying status, cancellation reason, and billable status are updated.

**Acceptance Scenarios**:

1. **Given** an appointment, **When** the user cancels it, **Then** status is set to Cancelled, cancellation details are recorded, and billable status is determined.

---

### User Story 4 - Mark Appointment as Completed (Priority: P4)

As a user, I want to mark appointments as completed, enter actual hours worked, and attach proof documents, so I can track work and resolve payment disputes.

**Why this priority**: Essential for billing and proof of work.

**Independent Test**: Can be fully tested by marking an appointment complete, entering hours, and attaching files.

**Acceptance Scenarios**:

1. **Given** a scheduled appointment, **When** the user marks it complete and enters actual hours, **Then** status is updated and completion details are saved.
2. **Given** a completed appointment, **When** the user attaches a photo, **Then** the file is saved and linked to the appointment.

---

### Edge Cases

- What happens if an appointment is cancelled after being marked complete?
- How does the system handle overlapping appointments?
- What if required fields are missing or invalid?
- What if a user tries to attach a file >10MB?
- How are appointments with missing location/contact handled?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to create appointments with date, start/end time, duration, location, contact, language, referral type, and comments.
- **FR-002**: System MUST allow users to edit appointment details.
- **FR-003**: System MUST allow users to cancel appointments, record who cancelled, timestamp, reason, and billable status.
- **FR-004**: System MUST allow users to mark appointments as completed, enter actual hours worked, and attach proof files (max 10MB each).
- **FR-005**: System MUST validate required fields and prevent invalid or incomplete appointments.
- **FR-006**: System MUST prevent overlapping appointments for the same user.
- **FR-007**: System MUST support filtering and searching appointments by date, status, location, contact, language, and referral type.
- **FR-008**: System MUST retain appointment records for 6 months.
- **FR-009**: System MUST prevent deletion of appointments (only cancellation allowed).

### Key Entities *(include if feature involves data)*

- **Appointment**: Represents an interpretation job. Attributes: id, date, startTime, endTime, requestedHours, locationId, contactId, language, referralType, comments, status, actualHoursWorked, completionDateTime, hourlyRate, cancelledBy, cancellationTimestamp, hoursNotice, isBillable, cancellationReason, paymentStatus, paymentDate, disputeNotes, attachedFiles.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can create a new appointment in under 2 minutes.
- **SC-002**: Users can mark an appointment complete in under 1 minute.
- **SC-003**: Users can cancel an appointment and record details in under 1 minute.
- **SC-004**: 100% of appointments have valid required fields and do not overlap.
- **SC-005**: No appointments are deleted; only cancelled.
- **SC-006**: Attached files are <10MB and linked to the correct appointment.

## Implementation Details

### Components
- `src/app/features/appointments/appointments-list/` - List view with filtering
- `src/app/features/appointments/appointment-form/` - Create/Edit form
- `src/app/features/appointments/appointment-detail/` - Detail view with actions
- `src/app/features/appointments/appointments-bulk-upload/` - Bulk entry (see bulk-upload.md)
- `src/app/features/appointments/file-upload/` - Photo attachments (see file-upload.md)

### Services
- `src/app/core/services/appointment.service.ts` - CRUD operations

### Models
- `src/app/core/models/appointment.model.ts` - Appointment interface

### Related Specifications
- See `bulk-upload.md` for bulk appointment entry via Handsontable
- See `file-upload.md` for photo attachment functionality
