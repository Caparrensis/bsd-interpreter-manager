# Implementation Plan: Location Management

**Branch**: `[location-management]` | **Date**: November 27, 2025 | **Spec**: ../location-management.md
**Input**: Feature specification from `/specs/location-management.md`

## Summary

Enable users to manage locations (schools, offices, virtual) with name, type, address, and Google Maps integration. Core requirements: add, edit, delete locations; validate fields; prevent deletion if referenced by appointments; support Google Maps links.

## Technical Context

**Language/Version**: TypeScript, Angular 21
**Primary Dependencies**: Angular Material, RxJS, AG Grid
**Storage**: Cloud database (Firebase or Supabase)
**Testing**: Jasmine/Karma (unit), Cypress (integration)
**Target Platform**: Web (desktop/mobile, Chrome/Safari/Edge/Firefox)
**Project Type**: Single web application
**Performance Goals**: Add/edit/delete location in <1s; UI responsive on mobile
**Constraints**: Address optional for virtual; Google Maps link validated; no duplicate names; cannot delete referenced locations
**Scale/Scope**: 20-30 locations, 1-2 users (MVP)

## Constitution Check

- Code Quality: Use Angular strict mode, TSLint/ESLint
- Testing Standards: Unit tests for services/components, integration tests for flows
- User Experience Consistency: Material Design, accessibility (WCAG 2.1 AA)
- Performance Budgets: UI actions <1s, page load <2s
- Observability: Console logging for errors, future cloud logging

## Project Structure

### Documentation (this feature)

```text
specs/location-management/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/app/core/models/location.model.ts
src/app/core/services/location.service.ts
src/app/features/locations/
  ├── locations-list/
  ├── location-form/
```

tests/unit/location.service.spec.ts
tests/integration/location-management.spec.ts
```

**Structure Decision**: Single web app, feature modules under `src/app/features/locations/`, core logic in `src/app/core/`

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None      | N/A        | N/A                                 |
