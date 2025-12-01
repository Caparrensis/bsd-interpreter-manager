# BSD Interpreter Appointment Manager - Application Overview

## Vision Statement

A comprehensive appointment management web application for independent interpretation contractors working with Bellevue School District (BSD). The app enables efficient scheduling, billing, and payment tracking while providing proof-of-work documentation to resolve payment disputes.

This application transforms the manual process of managing interpretation appointments into a streamlined digital workflow, accessible from both desktop and mobile devices.

## The Problem We're Solving

As an independent interpreter contractor for BSD:
- **Planning Challenge**: Need to see upcoming appointments clearly (next week, next month)
- **Billing Challenge**: Must track completed work, hours, and income for accurate monthly billing
- **Proof Challenge**: BSD's administrative processes sometimes fail, resulting in payment discrepancies
- **Documentation Challenge**: Need to maintain signed forms as proof of completed work
- **Relationship Building**: Need to track which jobs are personally requested vs open opportunities

## Target User

**Primary User:**
- Self-employed interpretation contractor
- Provides Spanish and French interpretation services
- Works with Bellevue School District (BSD)
- Manages 15-20 appointments per week
- Uses both desktop (home office) and mobile (on-site at schools)
- Needs to maintain records for billing and dispute resolution

**User Skill Level:**
- Comfortable with basic technology (email, web browsers)
- Uses Outlook/Hotmail for email and calendar
- Needs simple, intuitive interface
- Not a technical expert

## How It Works - User Workflow

### 1. Job Assignment (Outside the App)
1. BSD publishes interpretation jobs on their website
2. Interpreter applies for jobs (open or personally requested)
3. BSD emails confirmation with appointment details
4. **Interpreter enters appointment into this app**

### 2. Managing Appointments (Desktop)
1. Opens app on computer
2. Creates new appointment from BSD email details:
   - Date, start time, end time
   - Select location from saved schools/offices
   - Select contact person from saved BSD staff
   - Language (Spanish or French)
   - Job type (Open Job or Personally Requested)
   - Comments (room number, parking instructions, etc.)
3. Views calendar for upcoming week/month
4. Edits or cancels appointments as needed

### 3. At the School (Mobile)
1. Completes interpretation service
2. Obtains signed physical form from BSD staff
3. Opens app on phone
4. Finds the appointment
5. Takes photo of signed form
6. Attaches photo to appointment record
7. Marks appointment as complete
8. Enters actual hours worked

### 4. Monthly Billing (Desktop)
1. Filters appointments for the past month
2. Reviews completed and billable cancelled appointments
3. Sees total hours and expected income
4. Exports or generates billing report
5. Submits invoice to BSD

### 5. Payment Reconciliation (Desktop)
1. Receives payment from BSD
2. Marks paid appointments in the app
3. Identifies unpaid appointments
4. Flags payment disputes
5. Uses attached signed form photos as proof for disputes

## Core Features (High-Level)

### Data Management
- **Locations**: Manage 20-30 schools, offices, and virtual meeting locations
- **Contacts**: Maintain directory of BSD staff who request services
- **Appointments**: Track all interpretation jobs with complete details

### Appointment Lifecycle
- **Create**: Enter new appointments from BSD assignment emails
- **Schedule**: View upcoming appointments in calendar format
- **Complete**: Mark done, record actual hours, attach proof photos
- **Cancel**: Track cancellations (by BSD or interpreter) with billable status
- **Bill**: Generate monthly reports for invoicing
- **Track Payment**: Mark paid appointments and flag disputes

### Mobile Features
- Responsive web interface (works on phones and tablets)
- Camera access for photographing signed forms
- Quick appointment lookup and completion
- Photo attachment capability

### Reporting & Analytics
- Monthly billing summaries
- Income calculations (requested hours × hourly rate)
- Filter by date range, location, language, contact, status
- Track job types (open vs personally requested) for relationship building
- Payment status tracking

### Document Management
- Attach photos of signed forms to appointments
- File size limit: 10 MB per photo
- Support 1-2 photos per appointment
- Retain records for 6 months

## Data Retention Policy

- Keep appointment records for **6 months**
- Approximately 360-480 appointments in system at any time
- Older records can be archived or exported for long-term storage
- Estimated storage: 500-1000 photos maximum

## Technical Constraints

### Platform Requirements
- **Web-based application** accessible via browser
- Must work on **desktop/laptop** computers (primary use)
- Must work on **mobile phones** (iOS Safari, Android Chrome)
- Responsive design that adapts to screen size
- No offline capability required (internet always available)

### Technology Stack
- Angular 21 with TypeScript
- Angular Material for UI components
- AG Grid for complex data tables
- Handsontable for spreadsheet-like data entry
- Material Design system
- Cloud database for cross-device data sync

### Integration Requirements
- **Calendar Export**: Generate .ics files for Outlook/Hotmail
- **Google Maps**: Link to school addresses (nice to have)
- **Photo Capture**: Browser camera API for mobile photos
- **File Upload**: Support photo uploads from desktop

### Browser Support
- Chrome (desktop and Android)
- Safari (desktop and iOS)
- Edge
- Firefox

## Success Metrics

### User Efficiency
- Create new appointment in < 2 minutes
- Mark appointment complete in < 1 minute
- Generate monthly billing report in < 30 seconds
- Access signed form photos immediately when needed

### Business Value
- Reduce time spent on appointment management by 50%
- Zero missed appointments due to scheduling errors
- 100% retention of signed forms for dispute resolution
- Faster payment dispute resolution with documented proof

### System Performance
- Page load time < 2 seconds
- Photo upload time < 5 seconds
- Responsive on mobile devices
- Handle 500+ appointments without performance degradation

## Data Model Overview

### Locations
- Name (e.g., "Newport High School")
- Type: High School, Middle School, Elementary School, School District Facilities, Virtual
- Address (optional for Virtual)
- Notes/Comments
- Google Maps link (nice to have)

### Contacts
- First Name
- Last Name
- Email
- Mobile Phone
- Title/Role
- Comments

### Appointments
- **Scheduling Info**:
  - Date
  - Start Time
  - End Time
  - Requested Hours (calculated, rounded up to full hours)
  
- **Details**:
  - Location (reference to Locations)
  - Contact Person (reference to Contacts)
  - Language (Spanish or French)
  - Job Type (Open Job or Personally Requested)
  - Comments (room, parking, special instructions)
  
- **Status**: Scheduled, Completed, Cancelled
  
- **If Completed**:
  - Actual Hours Worked (rounded up to full hours)
  - Completion Date/Time
  - Hourly Rate (for income calculation)
  
- **If Cancelled**:
  - Cancelled By (BSD or Interpreter)
  - Cancellation Timestamp
  - Hours Notice (calculated)
  - Is Billable (Yes/No - user decides)
  - Cancellation Reason/Notes
  
- **Payment Tracking**:
  - Payment Status: Pending Payment, Paid, Payment Dispute
  - Payment Date (when marked paid)
  - Dispute Notes (if disputed)
  
- **Documentation**:
  - Attached Files (photos of signed forms)
  - Multiple photos per appointment (1-2 typically)
  - Max 10 MB per file

### User Settings
- Hourly Rate (for income calculations)
- Email address (for calendar invites)
- Notification preferences (future enhancement)

## Phase 1 Features (MVP - Minimum Viable Product)

### Priority 1: Core Appointment Management
- Create new appointments with all required fields
- View list of appointments (upcoming and past)
- Edit appointment details
- Search and filter appointments
- Delete is disabled (appointments can only be cancelled, never deleted)

### Priority 2: Location Management
- Add/edit locations (schools, offices, virtual)
- Store location type and address
- List all locations
- Search locations
- Delete unused locations

### Priority 3: Contact Management
- Add/edit BSD staff contacts
- Store contact details (name, email, phone, title)
- List all contacts
- Search contacts
- Delete unused contacts

### Priority 4: Cancellation Handling
- Mark appointment as cancelled
- Select who cancelled (BSD or Interpreter)
- Automatic timestamp of cancellation
- Calculate hours notice
- User determines if billable
- Add cancellation notes

## Phase 2 Features

### Priority 5: Completion Tracking
- Mark appointment as completed
- Enter actual hours worked (auto-round up)
- Automatic calculation of income (hours × rate)
- Completion timestamp

### Priority 6: Document Attachments
- Take photo with phone camera
- Upload photo from computer
- Attach multiple photos to appointment
- View attached photos in gallery
- Download photos
- 10 MB file size limit per photo

## Phase 3 Features

### Priority 7: Billing Reports
- Filter appointments by date range (monthly view)
- Show completed appointments + billable cancellations
- Calculate total requested hours
- Calculate total actual hours (completed only)
- Calculate expected income
- Breakdown by: Language, Location, Job Type, Contact
- Export to Excel or PDF
- Print-friendly format

### Priority 8: Payment Tracking
- Mark appointments as "Paid"
- Flag appointments as "Payment Dispute"
- Add dispute notes and details
- View all disputed appointments
- Generate dispute report with attached proof
- Payment history view

## Phase 4 Features (Nice to Have)

### Priority 9: Calendar Integration
- Generate .ics calendar file
- Email calendar invite to user's Outlook/Hotmail
- Include appointment details in calendar event
- Automatic calendar updates when appointment changes

### Future Enhancements (Post-MVP)
- Google Maps integration for directions to schools
- Analytics dashboard (job type trends, top contacts, income trends)
- Relationship tracking (% personally requested jobs over time)
- Email notifications and reminders
- Automated billing email to BSD
- Multi-user support (other interpreters)
- User authentication and security
- Data export/import for backups
- Appointment templates for recurring jobs
- Dark mode
- Print appointment schedule

## User Interface Design Vision

### Overall Aesthetic
- Clean, professional Material Design interface
- Spacious layout with generous white space
- Clear visual hierarchy
- Consistent color scheme (primary, accent, warn colors from Material palette)
- Mobile-first responsive design

### Key Screens

**1. Dashboard (Home)**
- Quick summary: Upcoming appointments this week
- Quick actions: Add Appointment, View Calendar
- Alerts: Appointments needing photos, pending payments

**2. Appointments List**
- Filterable table view (AG Grid)
- Columns: Date, Time, Location, Contact, Language, Status
- Quick actions per row: View, Edit, Complete, Cancel
- Color-coding by status
- Search and advanced filters

**3. Calendar View**
- Week view and Month view options
- Visual representation of appointments
- Click appointment to view details
- Empty time slots clearly visible

**4. Appointment Detail/Edit**
- Clean form with Material input fields
- Dropdowns for Location and Contact
- Date/time pickers
- Radio buttons for Language and Job Type
- Text area for Comments
- Photo gallery section
- Action buttons: Save, Cancel, Delete

**5. Add/Edit Location (Simple Form)**
- Name, Type dropdown, Address fields
- Save and Cancel buttons

**6. Add/Edit Contact (Simple Form)**
- Name, Email, Phone, Title, Comments
- Save and Cancel buttons

**7. Complete Appointment (Mobile-Optimized)**
- Large "Mark Complete" button
- Actual hours input (number spinner)
- Photo capture button (opens camera)
- Photo gallery view
- Confirm completion button

**8. Monthly Billing Report**
- Date range selector
- Filterable table of billable appointments
- Summary cards: Total Appointments, Total Hours, Total Income
- Breakdown charts
- Export button

**9. Payment Tracking**
- List of appointments pending payment
- Checkboxes to mark paid
- "Flag Dispute" button per appointment
- Dispute notes input
- Filter: All, Pending, Paid, Disputed

### Mobile-Specific Considerations
- Bottom navigation for main sections
- Swipe gestures for common actions
- Large touch-friendly buttons (min 44px height)
- Simplified forms on mobile
- Camera integration for photos
- Pull-to-refresh for data updates

### Accessibility
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- High contrast colors
- Clear focus indicators
- Descriptive labels and ARIA attributes

## Security & Privacy (Future - Phase 5+)

### Current Version (Single User, No Auth)
- No login required
- Data stored in cloud, accessible to anyone with URL
- Suitable for single user (the contractor)

### Future Multi-User Version
- User registration and authentication
- Each interpreter has own account
- Data isolation (users only see their own appointments)
- Secure password storage
- Session management
- Password reset functionality

### Data Protection
- HTTPS for all communications
- Encrypted data storage
- No sensitive student information stored
- Compliance with applicable data protection regulations
- Regular backups

## Browser/Device Compatibility

### Desktop Browsers (Primary Use)
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Mobile Browsers (Secondary Use)
- ✅ iOS Safari 14+ (iPhone, iPad)
- ✅ Android Chrome 90+

### Screen Sizes
- Desktop: 1920×1080 (primary), 1366×768 (minimum)
- Tablet: 768×1024 (iPad)
- Mobile: 375×667 (iPhone SE) to 414×896 (iPhone 11 Pro Max)

## Development Approach

### Technology Stack (Confirmed)
- **Frontend Framework**: Angular 21
- **UI Library**: Angular Material
- **Data Grid**: AG Grid (for appointment lists)
- **Data Entry**: Handsontable (for spreadsheet-like data entry if needed)
- **Styling**: Material Design system, custom theme
- **Icons**: Material Icons
- **Language**: TypeScript (strict mode)
- **State Management**: RxJS with Services
- **Backend/Database**: Cloud database (Firebase or Supabase recommended)
- **File Storage**: Cloud storage for photos
- **Deployment**: Web hosting (Vercel, Netlify, or similar)

### Development Phases
1. **Phase 1**: Core CRUD (Appointments, Locations, Contacts, Cancellations)
2. **Phase 2**: Completion & Documentation (Mark complete, attach photos)
3. **Phase 3**: Billing & Payment (Reports, payment tracking)
4. **Phase 4**: Enhancements (Calendar export, maps integration)
5. **Phase 5+**: Multi-user, authentication, advanced features

### Testing Strategy
- Unit tests for services and business logic
- Component tests for UI components
- Manual testing on target devices (desktop + mobile)
- User acceptance testing with the contractor
- Performance testing with realistic data volumes

## Constraints & Assumptions

### Assumptions
- Internet connectivity always available at schools and home
- User has smartphone with camera
- User has Outlook/Hotmail email account
- BSD continues current appointment assignment process via email
- Hourly rate remains relatively stable
- 6-month retention period is sufficient

### Constraints
- Budget: Developed efficiently using existing open-source tools
- Timeline: MVP in phases, iterative development
- Single user initially (multi-user in future)
- No integration with BSD systems (manual data entry required)
- File size limit: 10 MB per photo
- Storage limit: Reasonable cloud storage costs

### Technical Limitations
- No offline mode
- No native mobile app (web-based only)
- No real-time collaboration (single user)
- No automatic BSD integration

## Future Expansion Possibilities

### Multi-User Platform
- Other interpreters can sign up
- Shared location and contact databases
- Usage-based pricing
- Admin dashboard

### Advanced Features
- Automatic BSD integration (if API becomes available)
- SMS notifications for appointment reminders
- Automatic invoice generation
- Expense tracking (mileage, parking)
- Tax reporting features
- Client portal for BSD to view appointments

### Business Intelligence
- Advanced analytics and reporting
- Predictive scheduling
- Performance metrics
- Market rate comparisons

## Questions & Clarifications

### Resolved
- ✅ Data retention: 6 months
- ✅ Appointments per week: 15-20
- ✅ File size limit: 10 MB
- ✅ Authentication: Not needed initially
- ✅ Import existing data: No, starting fresh
- ✅ Calendar integration: Outlook/Hotmail .ics export
- ✅ Device priority: Desktop + mobile web (responsive)
- ✅ Offline mode: Not required

### To Be Determined Later
- Exact color scheme/theme for Material Design
- Logo and branding
- Cloud database choice (Firebase vs Supabase vs other)
- Hosting platform
- Domain name
- Future pricing model (if multi-user)

## Next Steps

1. ✅ Complete app-overview.md (this document)
2. ⏭️ Review and approve vision with user
3. ⏭️ Create technical implementation plan
4. ⏭️ Break down into development tasks
5. ⏭️ Begin Phase 1 development
6. ⏭️ Iterative testing and refinement
7. ⏭️ User acceptance testing
8. ⏭️ Deploy MVP
9. ⏭️ Gather feedback and plan Phase 2

---

## Document History

- **Version 1.0** - Initial comprehensive overview created based on detailed requirements gathering
- **Last Updated**: November 27, 2024
- **Status**: Ready for review and approval
