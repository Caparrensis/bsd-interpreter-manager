# Feature Specification: Contacts Management

**Feature Branch**: `[contacts-management]`  
**Created**: November 27, 2025  
**Updated**: December 1, 2025  
**Status**: Implemented ✅  
**Input**: User description: "Manage BSD staff contacts with CRUD operations and fields: first name, last name, email, mobile phone, title/role, comments. Contacts are referenced when creating appointments to track who requested each service."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Add New Contact (Priority: P1)

As a user, I want to add a new BSD staff contact with all required details, so I can reference them when creating appointments.

**Why this priority**: Contacts must exist before appointments can be properly tracked and referenced.

**Independent Test**: Can be fully tested by adding a contact and verifying it appears in the contact list and is selectable in appointment forms.

**Acceptance Scenarios**:

1. **Given** the contact management screen, **When** the user enters valid details and submits, **Then** the new contact is saved and listed.
2. **Given** the contact management screen, **When** the user omits required fields, **Then** validation errors are shown and contact is not saved.

---

### User Story 2 - Edit Existing Contact (Priority: P2)

As a user, I want to edit the details of an existing contact, so I can keep information up to date.

**Why this priority**: Ensures data accuracy for appointment tracking and communication.

**Independent Test**: Can be fully tested by editing a contact and verifying changes are reflected in the list and appointment forms.

**Acceptance Scenarios**:

1. **Given** a contact in the list, **When** the user edits its details, **Then** the updated information is saved and displayed.

---

### User Story 3 - Delete Unused Contact (Priority: P3)

As a user, I want to delete contacts that are no longer needed, so my list stays relevant and uncluttered.

**Why this priority**: Improves usability and data hygiene.

**Independent Test**: Can be fully tested by deleting a contact and verifying it is removed from the list and cannot be selected for new appointments.

**Acceptance Scenarios**:

1. **Given** a contact in the list, **When** the user deletes it, **Then** it is removed and not available for selection in appointment forms.

---

### Edge Cases

- What happens when a contact is deleted but is referenced by existing appointments?
- How does the system handle invalid email or phone formats?
- What if the user tries to add a duplicate contact?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST allow users to add new contacts with first name, last name, email, mobile phone, title/role, and comments.
- **FR-002**: System MUST allow users to edit contact details.
- **FR-003**: System MUST allow users to delete unused contacts.
- **FR-004**: System MUST validate required fields (first name, last name, email).
- **FR-005**: System MUST validate email and phone formats.
- **FR-006**: System MUST prevent deletion of contacts referenced by existing appointments (or prompt user to reassign/delete those appointments).
- **FR-007**: System MUST prevent duplicate contacts (same name and email).

### Key Entities *(include if feature involves data)*

- **Contact**: Represents a BSD staff member. Attributes: id, firstName, lastName, email, mobilePhone, title, comments.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can add a new contact in under 1 minute.
- **SC-002**: Users can edit contact details and see changes reflected immediately.
- **SC-003**: Users cannot delete contacts referenced by appointments.
- **SC-004**: 100% of contacts have valid required fields and formats.
- **SC-005**: No duplicate contacts in the system.
