# Feature Specification: Job Types Management

**Feature Branch**: `[job-types-management]`  
**Created**: December 1, 2025  
**Status**: Implemented ✅  
**Input**: User description: "Manage job types (categories of interpretation work) with name, description, and active status for filtering in appointment forms"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Add New Job Type (Priority: P1)

As a user, I want to add a new job type with name, description, and active status, so I can categorize appointments by type of work.

**Why this priority**: Job types provide categorization for appointments and reporting.

**Independent Test**: Can be fully tested by adding a job type and verifying it appears in the list and is selectable in appointment forms.

**Acceptance Scenarios**:

1. **Given** the job types management screen, **When** the user enters valid details and submits, **Then** the new job type is saved and listed.
2. **Given** the job types management screen, **When** the user omits the name, **Then** validation errors are shown and job type is not saved.

---

### User Story 2 - Edit Existing Job Type (Priority: P2)

As a user, I want to edit the details of an existing job type, so I can update information or deactivate types no longer used.

**Why this priority**: Ensures data accuracy and allows managing active/inactive types.

**Independent Test**: Can be fully tested by editing a job type and verifying changes are reflected in the list.

**Acceptance Scenarios**:

1. **Given** a job type in the list, **When** the user edits its details, **Then** the updated information is saved and displayed.
2. **Given** a job type, **When** the user sets isActive to false, **Then** the job type is hidden from appointment form dropdowns.

---

### User Story 3 - Delete Job Type (Priority: P3)

As a user, I want to delete job types that are no longer needed, so my list stays relevant.

**Why this priority**: Improves usability and data hygiene.

**Independent Test**: Can be fully tested by deleting a job type and verifying it is removed.

**Acceptance Scenarios**:

1. **Given** a job type in the list, **When** the user deletes it, **Then** it is removed from the list.

---

### Edge Cases

- What happens when a job type is deleted but referenced by existing appointments?
- How does the system handle duplicate job type names?
- What if all job types are deactivated?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to add new job types with name, description, and isActive flag.
- **FR-002**: System MUST allow users to edit job type details.
- **FR-003**: System MUST allow users to delete job types.
- **FR-004**: System MUST validate required fields (name).
- **FR-005**: System MUST filter appointment form dropdowns to show only active job types.
- **FR-006**: System MUST persist job types to Firebase Firestore.

### Key Entities *(include if feature involves data)*

- **JobType**: Represents a category of interpretation work. Attributes: id, name, description, isActive.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can add a new job type in under 30 seconds.
- **SC-002**: Users can edit job type details and see changes reflected immediately.
- **SC-003**: Only active job types appear in appointment form dropdowns.
- **SC-004**: 100% of job types have valid required fields.

## Implementation Details

### Location
- Component: `src/app/features/utilities/job-types/`
- Service: `src/app/core/services/job-type.service.ts`
- Model: `src/app/core/models/job-type.model.ts`

### Navigation
- Accessible via Utilities menu in sidebar
- Route: `/utilities/job-types`
