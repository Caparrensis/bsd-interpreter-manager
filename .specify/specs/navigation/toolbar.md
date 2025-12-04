# Feature Specification: Top Toolbar Navigation

**Feature Branch**: `[navigation]`  
**Created**: December 1, 2025  
**Status**: Implemented ✅  
**Input**: User description: "Top navigation bar with app title, menu toggle, and quick access buttons"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Use Top Toolbar (Priority: P1)

As a user, I want to see a top toolbar with the app name and quick navigation buttons, so I can identify the app and access main features.

**Why this priority**: Provides app branding and secondary navigation.

**Independent Test**: Can be fully tested by viewing the toolbar and clicking navigation buttons.

**Acceptance Scenarios**:

1. **Given** any page in the app, **When** the toolbar is visible, **Then** the app title "BSD Interpreter Manager" is displayed.
2. **Given** the toolbar, **When** the user clicks a navigation button, **Then** the corresponding page loads.

---

### User Story 2 - Toggle Sidebar (Priority: P2)

As a user, I want to click the menu icon in the toolbar to toggle the sidebar, so I can control the sidebar visibility.

**Why this priority**: Provides convenient access to sidebar toggle.

**Independent Test**: Can be fully tested by clicking the menu icon and verifying sidebar toggles.

**Acceptance Scenarios**:

1. **Given** the toolbar, **When** the user clicks the menu icon, **Then** the sidebar collapses or expands.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a fixed top toolbar.
- **FR-002**: System MUST show app icon and title "BSD Interpreter Manager".
- **FR-003**: System MUST provide menu toggle button to control sidebar.
- **FR-004**: System MUST show quick navigation buttons for Appointments, Locations, Contacts.
- **FR-005**: System MUST highlight the active navigation button.
- **FR-006**: Toolbar MUST be sticky (always visible when scrolling).

### Toolbar Layout

```
[☰] [📅] BSD Interpreter Manager                    [Appointments] [Locations] [Contacts]
```

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Toolbar is visible on all pages.
- **SC-002**: Menu toggle controls sidebar visibility.
- **SC-003**: Navigation buttons route to correct pages.
- **SC-004**: Active button is visually highlighted.

## Implementation Details

### Location
- Component: `src/app/app.html` and `src/app/app.css`
- Uses Angular Material: `mat-toolbar`, `mat-icon-button`, `mat-button`

### Key Styles
- Background: #d3d3d3 (gray)
- Title color: #C00000 (red)
- Sticky positioning with z-index: 100
- Shadow: 0 2px 4px rgba(0,0,0,0.1)
