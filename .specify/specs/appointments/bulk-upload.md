# Feature Specification: Bulk Upload Appointments

**Feature Branch**: `[bulk-upload]`  
**Created**: December 1, 2025  
**Status**: Implemented ✅  
**Input**: User description: "Allow bulk entry of appointments using a spreadsheet-like interface with Handsontable, supporting paste from Excel and dropdown selections for locations, contacts, and other fields"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Enter Multiple Appointments (Priority: P1)

As a user, I want to enter multiple appointments at once in a spreadsheet-like interface, so I can quickly add a week's worth of appointments.

**Why this priority**: Major time saver for users who receive multiple appointment assignments at once.

**Independent Test**: Can be fully tested by entering data in multiple rows and saving all appointments.

**Acceptance Scenarios**:

1. **Given** the bulk upload screen, **When** the user enters valid data in multiple rows, **Then** all appointments are created when Validate & Save is clicked.
2. **Given** the bulk upload screen, **When** the user clicks cells, **Then** they can edit the content directly.
3. **Given** the bulk upload screen, **When** the user double-clicks a dropdown column, **Then** a dropdown appears with valid options.

---

### User Story 2 - Paste from Excel (Priority: P2)

As a user, I want to paste data from Excel into the spreadsheet, so I can quickly transfer appointment data.

**Why this priority**: Enables efficient data entry from existing spreadsheets.

**Independent Test**: Can be fully tested by copying data from Excel and pasting into the grid.

**Acceptance Scenarios**:

1. **Given** data copied from Excel, **When** the user pastes into the grid, **Then** the data is populated across multiple cells.

---

### User Story 3 - Validation Before Save (Priority: P3)

As a user, I want the system to validate all entries before saving, so I can fix errors before committing.

**Why this priority**: Prevents invalid data from being saved.

**Independent Test**: Can be fully tested by entering invalid data and verifying error messages appear.

**Acceptance Scenarios**:

1. **Given** rows with missing required fields, **When** Validate & Save is clicked, **Then** error messages identify which rows have issues.
2. **Given** invalid location/contact names, **When** Validate & Save is clicked, **Then** errors indicate the values must match existing records.

---

### Edge Cases

- What happens if user pastes data with invalid formats?
- How are empty rows handled (skipped)?
- What if dropdown sources haven't loaded yet?
- How does the system handle partial saves (some valid, some invalid)?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a Handsontable grid with columns: Date, Start Time, End Time, Location, Job Type, Contact, Language, Referral Type, Status, Comments.
- **FR-002**: System MUST allow direct cell editing by clicking.
- **FR-003**: System MUST provide dropdown selection for Location, Job Type, Contact, Language, Referral Type, and Status columns.
- **FR-004**: System MUST support paste from clipboard (Excel compatibility).
- **FR-005**: System MUST validate all rows before saving.
- **FR-006**: System MUST display validation errors with row numbers.
- **FR-007**: System MUST only save appointments that pass validation.
- **FR-008**: System MUST provide at least 10 empty rows by default with auto-expansion.

### Key Entities *(include if feature involves data)*

- Uses existing **Appointment** entity for saving.
- Dropdown sources from: **Location**, **Contact**, **JobType** services.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can enter 10 appointments in under 5 minutes.
- **SC-002**: Users can click any cell to edit it.
- **SC-003**: Dropdown columns show correct options from database.
- **SC-004**: Paste from Excel works correctly.
- **SC-005**: Validation errors clearly identify problematic rows.

## Implementation Details

### Location
- Component: `src/app/features/appointments/appointments-bulk-upload/`

### Technical Notes
- **IMPORTANT**: Uses manual Handsontable instantiation (`new Handsontable(...)`) instead of Angular `<hot-table>` wrapper.
- Reason: Angular wrapper had issues with mouse click events not propagating to cells.
- Handsontable instance is created in `ngAfterViewInit` using `ngZone.runOutsideAngular()`.
- Instance is destroyed in `ngOnDestroy` to prevent memory leaks.

### Navigation
- Accessible via Utilities menu in sidebar
- Route: `/appointments/bulk-upload`

### Dependencies
- handsontable: ^16.2.0
- @handsontable/angular: ^16.2.0 (imported but not used for rendering)
- CSS: `@import 'handsontable/dist/handsontable.full.min.css'` in styles.css
