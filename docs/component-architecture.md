# Component Architecture

## Global State
- `AuthContext`
  - `user`
  - `token`
  - `isAuthenticated`
  - `login`, `logout`, `register`, `hydrate`

## Local State
- Form state for auth and plan editors
- Filter/sort controls on dashboards
- Async UI states per request (`loading`, `error`, `success`)

## Reusable Components
1. `AppShell`
2. `AuthForm`
3. `RoleGuard`
4. `PlanCard`
5. `ExerciseItemEditor`
6. `VideoLinkInput`
7. `StatusBadge`

## Page-to-Component Mapping
- Landing: `AppShell`
- Login/Register: `AuthForm`
- Dashboard: `RoleGuard`, `PlanCard`, `StatusBadge`
- Profile: `AppShell`

## State Strategy
- Global: Auth/session/user role
- Local: Inputs, temporary lists, form validation messages