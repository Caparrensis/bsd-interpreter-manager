# Feature Specification: File Upload / Photo Attachments

**Feature Branch**: `[file-upload]`  
**Created**: December 1, 2025  
**Status**: Implemented ✅  
**Input**: User description: "Allow users to attach photos of signed forms to appointments as proof of completed work"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Upload Photo to Appointment (Priority: P1)

As a user, I want to upload a photo of a signed form to an appointment, so I have proof of completed work for billing disputes.

**Why this priority**: Critical for dispute resolution and proof of work.

**Independent Test**: Can be fully tested by uploading a file to an appointment and verifying it appears in the attachments.

**Acceptance Scenarios**:

1. **Given** an appointment detail view, **When** the user uploads a photo, **Then** the file is stored and linked to the appointment.
2. **Given** an uploaded file, **When** the user views the appointment, **Then** the attached files are visible and downloadable.

---

### User Story 2 - Take Photo with Camera (Priority: P2)

As a user on mobile, I want to take a photo directly with my phone camera, so I can quickly capture signed forms on-site.

**Why this priority**: Enables mobile workflow at schools.

**Independent Test**: Can be tested on mobile by using camera capture functionality.

**Acceptance Scenarios**:

1. **Given** a mobile device, **When** the user clicks upload, **Then** they can choose to take a photo with the camera.

---

### User Story 3 - View and Download Attachments (Priority: P3)

As a user, I want to view and download attached files, so I can access proof documents when needed.

**Why this priority**: Essential for dispute resolution.

**Independent Test**: Can be fully tested by viewing an appointment with attachments and downloading files.

**Acceptance Scenarios**:

1. **Given** an appointment with attachments, **When** the user clicks a file, **Then** they can view or download it.

---

### Edge Cases

- What happens if file exceeds 10MB limit?
- How are invalid file types handled?
- What if upload fails mid-way?
- How are files stored (Firebase Storage)?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow file upload via file picker.
- **FR-002**: System MUST support camera capture on mobile devices.
- **FR-003**: System MUST enforce 10MB file size limit.
- **FR-004**: System MUST store files in Firebase Storage.
- **FR-005**: System MUST link file URLs to appointment records.
- **FR-006**: System MUST display attached files in appointment detail view.
- **FR-007**: System MUST allow file download.

### Key Entities *(include if feature involves data)*

- **Appointment.attachedFiles**: Array of file URLs stored in the appointment record.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can upload a photo in under 5 seconds.
- **SC-002**: Files under 10MB upload successfully.
- **SC-003**: Files over 10MB are rejected with clear error message.
- **SC-004**: Attached files are accessible from appointment detail view.

## Implementation Details

### Location
- Component: `src/app/features/appointments/file-upload/`
- Used within: Appointment Detail and Appointment Form components

### Technical Notes
- Files stored in Firebase Storage
- File URLs stored in Firestore appointment document
- Supports image files (jpg, png, etc.)
