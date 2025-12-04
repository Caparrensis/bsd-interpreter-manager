# Feature Specification: Location Management

**Feature Branch**: `[location-management]`  
**Created**: November 27, 2025  
**Updated**: December 1, 2025  
**Status**: Implemented ✅  
**Input**: User description: "Manage locations (schools, offices, virtual) with name, type, address, and Google Maps integration"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Add New Location (Priority: P1)

As a user, I want to add a new location (school, office, or virtual) with its name, type, address, and optional Google Maps link, so I can use it for appointment scheduling.

**Why this priority**: Core to appointment management; locations must exist before appointments can be scheduled.

**Independent Test**: Can be fully tested by adding a location and verifying it appears in the location list and is selectable in appointment forms.

**Acceptance Scenarios**:

1. **Given** the location management screen, **When** the user enters valid details and submits, **Then** the new location is saved and listed.
2. **Given** the location management screen, **When** the user enters a virtual location, **Then** address is optional and Google Maps link is hidden.

---

### User Story 2 - Edit Existing Location (Priority: P2)

As a user, I want to edit the details of an existing location, so I can keep information up to date.

**Why this priority**: Ensures data accuracy for scheduling and reporting.

**Independent Test**: Can be fully tested by editing a location and verifying changes are reflected in the list and appointment forms.

**Acceptance Scenarios**:

1. **Given** a location in the list, **When** the user edits its details, **Then** the updated information is saved and displayed.

---

### User Story 3 - Delete Unused Location (Priority: P3)

As a user, I want to delete locations that are no longer needed, so my list stays relevant and uncluttered.

**Why this priority**: Improves usability and data hygiene.

**Independent Test**: Can be fully tested by deleting a location and verifying it is removed from the list and cannot be selected for new appointments.

**Acceptance Scenarios**:

1. **Given** a location in the list, **When** the user deletes it, **Then** it is removed and not available for selection in appointment forms.

---

### Edge Cases

- What happens when a location is deleted but is referenced by existing appointments?
- How does the system handle invalid addresses or Google Maps links?
- What if the user tries to add a duplicate location?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to add new locations with name, type, address, and optional Google Maps link.
- **FR-002**: System MUST allow users to edit location details.
- **FR-003**: System MUST allow users to delete unused locations.
- **FR-004**: System MUST validate required fields (name, type; address for non-virtual).
- **FR-005**: System MUST hide address and Google Maps link fields for virtual locations.
- **FR-006**: System MUST prevent deletion of locations referenced by existing appointments (or prompt user to reassign/delete those appointments).
- **FR-007**: System MUST validate Google Maps link format if provided.
- **FR-008**: System MUST prevent duplicate location names.

### Key Entities *(include if feature involves data)*

- **Location**: Represents a school, office, or virtual meeting place. Attributes: id, name, type, address (optional for virtual), notes, googleMapsLink.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can add a new location in under 1 minute.
- **SC-002**: Users can edit location details and see changes reflected immediately.
- **SC-003**: Users cannot delete locations referenced by appointments.
- **SC-004**: 100% of locations have valid required fields and, if present, valid Google Maps links.
- **SC-005**: No duplicate location names in the system.
