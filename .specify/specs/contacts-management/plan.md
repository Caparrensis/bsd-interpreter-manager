# Implementation Plan: Contacts Management

**Branch**: `[contacts-management]` | **Date**: November 27, 2025 | **Spec**: ../contacts-management.md
**Input**: Feature specification from `/specs/contacts-management.md`

## Summary

Enable users to manage BSD staff contacts with CRUD operations and fields: first name, last name, email, mobile phone, title/role, and comments. Contacts are referenced when creating appointments to track who requested each service.

## Technical Context

**Language/Version**: TypeScript, Angular 21
**Primary Dependencies**: Angular Material, RxJS
**Storage**: Cloud database (Firebase or Supabase)
**Testing**: Jasmine/Karma (unit), Cypress (integration)
**Target Platform**: Web (desktop/mobile, Chrome/Safari/Edge/Firefox)
**Project Type**: Single web application
**Performance Goals**: Add/edit/delete contact in <1s; UI responsive on mobile
**Constraints**: Required fields and formats validated; no duplicate contacts; cannot delete referenced contacts
**Scale/Scope**: 20-50 contacts, 1-2 users (MVP)

## Constitution Check

- Code Quality: Angular strict mode, TSLint/ESLint
- Testing Standards: Unit tests for services/components, integration tests for flows
- User Experience Consistency: Material Design, accessibility (WCAG 2.1 AA)
- Performance Budgets: UI actions <1s, page load <2s
- Observability: Console logging for errors, future cloud logging

## Project Structure

### Documentation (this feature)

```text
specs/contacts-management/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/app/core/models/contact.model.ts
src/app/core/services/contact.service.ts
src/app/features/contacts/
  ├── contacts-list/
  ├── contact-form/
```

tests/unit/contact.service.spec.ts
tests/integration/contacts-management.spec.ts
```

**Structure Decision**: Single web app, feature modules under `src/app/features/contacts/`, core logic in `src/app/core/`

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None      | N/A        | N/A                                 |
