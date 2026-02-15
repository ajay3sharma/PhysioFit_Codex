# Wireframes and Page Flow

## Required Pages
1. Landing/Home
2. Login
3. Registration
4. Dashboard
5. Profile/Settings

## Navigation Flow
- Unauthenticated:
  - Landing -> Login -> Dashboard (after auth)
  - Landing -> Register -> Dashboard (after auth)
- Authenticated:
  - Dashboard -> Profile
  - Dashboard -> Plan details/actions
  - Logout -> Landing

## Wireframe Notes (Text)
- Landing: value proposition + CTA buttons for Login/Register
- Login/Register: simple form cards with validation states
- Dashboard (Physio/Admin): plan list, create/edit controls, patient selector
- Dashboard (Patient): assigned plan cards + mark completion action
- Profile: user details and account preferences

## CRUD Entry Points
- Create: Dashboard (physio/admin)
- Read: Dashboard + plan detail route
- Update: Plan edit form
- Delete: Plan card action menu (physio/admin only)