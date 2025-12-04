# Feature Specification: Sidebar Navigation

**Feature Branch**: `[navigation]`  
**Created**: December 1, 2025  
**Status**: Implemented ✅  
**Input**: User description: "Left sidebar with collapsible navigation, quick links, and nested menus for major features"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Navigate Using Sidebar (Priority: P1)

As a user, I want to use a sidebar to navigate to different sections of the app, so I can quickly access appointments, contacts, locations, and utilities.

**Why this priority**: Primary navigation mechanism for the application.

**Independent Test**: Can be fully tested by clicking sidebar links and verifying correct routes are loaded.

**Acceptance Scenarios**:

1. **Given** the sidebar is visible, **When** the user clicks a navigation item, **Then** the corresponding page loads.
2. **Given** the sidebar, **When** the user clicks an expansion panel, **Then** nested menu items are revealed.

---

### User Story 2 - Collapse/Expand Sidebar (Priority: P2)

As a user, I want to collapse the sidebar to save screen space, so I can focus on the main content area.

**Why this priority**: Improves usability on smaller screens.

**Independent Test**: Can be fully tested by clicking the toggle button and verifying sidebar collapses/expands.

**Acceptance Scenarios**:

1. **Given** the sidebar is expanded, **When** the user clicks the menu toggle, **Then** the sidebar collapses to icon-only mode.
2. **Given** the sidebar is collapsed, **When** the user clicks the menu toggle, **Then** the sidebar expands to show labels.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a left sidebar with navigation links.
- **FR-002**: System MUST support collapsible/expandable sidebar.
- **FR-003**: System MUST show nested menus using expansion panels for Appointments, Contacts, Locations, Utilities.
- **FR-004**: System MUST highlight the active navigation item.
- **FR-005**: System MUST show "Quick Links" title at the top.
- **FR-006**: System MUST provide quick shortcuts for New Appointment, New Contact, New Location.

### Navigation Structure

```
Quick Links
├── Appointments (expandable)
│   ├── + New Appointment
│   ├── Upcoming
│   └── Past
├── Contacts (expandable)
│   ├── + New Contact
│   └── All Contacts
├── Locations (expandable)
│   ├── + New Location
│   └── All Locations
└── Utilities (expandable)
    ├── Bulk Upload Appointments
    └── Job Types
```

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All navigation links route to correct pages.
- **SC-002**: Sidebar collapses/expands smoothly.
- **SC-003**: Active link is visually highlighted.
- **SC-004**: Nested menus expand/collapse correctly.

## Implementation Details

### Location
- Component: `src/app/app.html` and `src/app/app.css`
- Uses Angular Material: `mat-sidenav`, `mat-sidenav-container`, `mat-nav-list`, `mat-expansion-panel`

### Key Styles
- Expanded width: 240px
- Collapsed width: 64px
- Background: #f5f5f5
- Active link: Blue highlight with left border
