<!--
Sync Impact Report
- Version change: unknown -> 1.0.0
- Modified principles:
	- [PRINCIPLE_1_NAME] -> I. Code Quality (NON-NEGOTIABLE)
	- [PRINCIPLE_2_NAME] -> II. Testing Standards (NON-NEGOTIABLE)
	- [PRINCIPLE_3_NAME] -> III. User Experience Consistency
	- [PRINCIPLE_4_NAME] -> IV. Performance Requirements
	- [PRINCIPLE_5_NAME] -> V. Developer Experience & Observability
- Added sections: SECTION_2_NAME (Operational Constraints & Standards), SECTION_3_NAME (Development Workflow & Quality Gates)
- Removed sections: none
- Templates reviewed/updated:
	- .specify/templates/plan-template.md: ✅ updated (Constitution Check expanded)
	- .specify/templates/spec-template.md: ✅ updated (explicit test & acceptance rules)
	- .specify/templates/tasks-template.md: ✅ updated (tests marked MANDATORY)
	- .specify/templates/checklist-template.md: ⚠ pending (sample items remain; no change)
	- .specify/templates/agent-file-template.md: ✅ reviewed (no changes needed)
	- .specify/templates/commands/: ⚠ missing (no command templates found; please verify)
- Follow-up TODOs:
	- TODO(RATIFICATION_DATE): confirm original ratification date if different from 2025-11-26
	- Verify `.specify/templates/commands/` files exist and update command docs to reference new gates if present
-->

# My-first-App Constitution

## Project Status

**Last Updated**: December 1, 2025  
**Total Lines of Code**: ~5,000 (2,720 TypeScript, 1,018 HTML, 1,232 CSS/SCSS)

### Completed Features ✅
- Core CRUD for Locations, Contacts, Appointments, Job Types (Create, Edit, Delete, List; Firestore persistence)
- Appointments list with columns: Date, Time, Location, Contact, Language, Job Type, Hours, Status
- Complete Appointment workflow (actual hours, completion timestamp, status update, payment status)
- Cancel Appointment workflow (Material Dialog, cancellation details, billable status, status update)
- **Bulk Upload Appointments** (Handsontable spreadsheet interface, paste from Excel, dropdown selections)
- **File Attachments** (photo upload, Firebase Storage, camera capture on mobile)
- **Job Types Management** (name, description, isActive filtering)
- **Dashboard** (home screen with upcoming appointments)
- Angular 21 standalone components, Angular Material UI, Firebase Firestore, routing
- Collapsible sidebar navigation with nested menus

### Remaining Features 📋
- Billing reports (monthly summaries)
- Payment tracking (mark paid, disputes)
- Calendar view for appointments
- Mobile responsive improvements
- Export to Excel/PDF

## I. Technology Stack

### Core Framework
- Angular 21 with TypeScript
- Use standalone components (no NgModules unless absolutely necessary)
- RxJS for reactive programming

### UI Libraries
- Angular Material - primary UI component library
- AG Grid - for complex data tables with sorting/filtering/grouping
- Handsontable 16.2.0 - for spreadsheet-like data entry
  - **Important**: Use manual instantiation (`new Handsontable(...)`) instead of Angular `<hot-table>` wrapper for proper mouse event handling
  - Create instance in `ngAfterViewInit` using `ngZone.runOutsideAngular()`
  - Destroy instance in `ngOnDestroy` to prevent memory leaks
- Material Icons for all icons

### Backend & Storage
- Firebase Firestore - document database for all entities
- Firebase Storage - file storage for photo attachments

### Build Tools
- Angular CLI for all builds and scaffolding
- npm for package management

## II. Code Quality Standards

### TypeScript Rules
- Strict mode enabled
- No 'any' types - use proper typing
- Use interfaces for data models
- Use enums for constants

### Code Organization
- One component per file
- Maximum 300 lines per file
- Components in /components folder
- Services in /services folder
- Models/interfaces in /models folder

### Naming Conventions
- Components: PascalCase (UserListComponent)
- Services: PascalCase with Service suffix (DataService)
- Variables/functions: camelCase
- Constants: UPPER_SNAKE_CASE
- Files: kebab-case (user-list.component.ts)

## III. Testing Requirements

### Unit Tests
- Every component must have a test file
- Every service must have a test file
- Use Jasmine and Karma (Angular defaults)
- Minimum 70% code coverage

### Test Naming
- describe() blocks: "ComponentName" or "ServiceName"
- it() blocks: should describe the expected behavior

## IV. Documentation Standards

### Code Comments
- JSDoc comments for all public methods
- Inline comments only for complex logic
- No obvious comments (bad: "// increment counter")

### Component Documentation
- Each component must have a brief description at the top
- Document @Input and @Output properties
- Document public methods

## V Data Management

### State Management
- Use RxJS BehaviorSubjects for shared state
- Services handle data, components display it
- No business logic in components

### API Calls
- All HTTP calls in dedicated services
- Use environment files for API endpoints
- Handle errors consistently with error interceptors

## VI. Performance Standards

### Angular Optimization
- Use OnPush change detection strategy where possible
- Lazy load routes and modules
- Use trackBy with *ngFor
- Unsubscribe from observables (use takeUntil pattern)

### Bundle Size
- Keep initial bundle under 500KB
- Lazy load large components (AG Grid, Handsontable)

## VII. Accesibilty

### WCAG 2.1 AA Compliance
- All interactive elements must be keyboard accessible
- Proper ARIA labels on custom components
- Color contrast ratio minimum 4.5:1
- All images must have alt text
- Focus indicators must be visible

### Forms
- All form fields must have labels
- Error messages must be descriptive
- Required fields clearly marked

## VIII. Security Standards

### Input Validation
- Sanitize all user inputs
- Use Angular's built-in XSS protection
- Never use innerHTML with user content

### Authentication
- Store tokens securely (not in localStorage for sensitive apps)
- Implement route guards for protected pages
- Handle 401/403 errors consistently

## IX. Version Control - Git practices

### Commit Messages
- Use conventional commits format
- Format: type(scope): message
- Example: feat(user-list): add sorting capability

### Branching
- main branch is always deployable
- feature branches: feature/description
- bug fixes: fix/description

## X. Prohibited Practices. What not to do

### Never Use
- jQuery or direct DOM manipulation
- Non-Angular libraries that bypass change detection
- Inline styles (use CSS/SCSS files)
- console.log in production code (use proper logging)
- Magic numbers (use named constants)

### Avoid
- Nested subscriptions (use operators like switchMap)
- Complex logic in templates
- Deeply nested components (max 3 levels)

## XI. Development Workflow

### Before Coding
1. Write or review the specification
2. Review the technical plan
3. Break down into tasks

### While Coding
- Run `ng serve` to test changes
- Check browser console for errors
- Test on Chrome and Firefox minimum

### Before Committing
- Run `ng lint` to check code quality
- Run tests: `ng test`
- Build: `ng build` to catch compilation errors


