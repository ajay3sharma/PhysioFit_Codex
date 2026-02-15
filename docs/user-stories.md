# User Stories (Prioritized)

## Priority 1
### US-01 Registration (3h)
As a patient, I want to register so I can access my treatment plans.
- Acceptance criteria:
  - Valid form fields are required
  - Duplicate emails are rejected
  - New users default to `PATIENT`

### US-02 Login (3h)
As a user, I want to log in so I can access my dashboard.
- Acceptance criteria:
  - Valid credentials return JWT
  - Invalid credentials show clear error
  - Session persists after refresh

### US-03 Protected Routes (3h)
As an authenticated user, I should access protected pages only when logged in.
- Acceptance criteria:
  - Unauthenticated users are redirected to login
  - Token validation happens on app load

### US-04 Plan CRUD for Physio/Admin (8h)
As a physio/admin user, I want to create/update/delete treatment plans for patients.
- Acceptance criteria:
  - Only physio/admin can mutate plans
  - Each plan stores exercise list and optional video URLs

## Priority 2
### US-05 Patient Plan View (4h)
As a patient, I want to view assigned plans only.
- Acceptance criteria:
  - Patient sees only own plans
  - Response excludes other patients' plans

### US-06 Progress Submission (5h)
As a patient, I want to mark exercise completion so physio can track adherence.
- Acceptance criteria:
  - Progress record is created with timestamp
  - Patient can only submit against own assigned plans

### US-07 Profile Page (3h)
As a user, I want to view account information in one place.
- Acceptance criteria:
  - Profile displays name, email, roles
  - Unauthorized users cannot access profile page

## Priority 3
### US-08 UX Feedback States (3h)
As a user, I want clear loading/error/success feedback on actions.
- Acceptance criteria:
  - Async actions show loading state
  - Errors are actionable
  - Success states are visible

## Total Estimate
- 32 hours