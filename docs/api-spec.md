# API Specification

Base path: `/api`

## Auth
### POST `/auth/register`
Request:
```json
{ "name": "Jane", "email": "jane@example.com", "password": "StrongPass123!" }
```
Response `201`:
```json
{ "token": "...", "user": { "id": "...", "name": "Jane", "email": "jane@example.com", "roles": ["PATIENT"] } }
```

### POST `/auth/login`
Request:
```json
{ "email": "jane@example.com", "password": "StrongPass123!" }
```
Response `200`: same shape as register.

### GET `/auth/me`
Headers: `Authorization: Bearer <token>`
Response `200`: current user profile.

## Treatment Plans
### POST `/plans`
Roles: `PHYSIO`, `ADMIN`

### GET `/plans`
Roles: all authenticated users.
- `PATIENT`: own plans only
- `PHYSIO/ADMIN`: plans they manage

### GET `/plans/:id`
Roles: authorized owner/assignee only.

### PUT `/plans/:id`
Roles: `PHYSIO`, `ADMIN`

### DELETE `/plans/:id`
Roles: `PHYSIO`, `ADMIN`

## Plan Progress
### POST `/plans/:id/progress`
Roles: `PATIENT`
Creates progress entry for own plan only.

## Error Codes
- `400` validation error
- `401` unauthenticated
- `403` unauthorized
- `404` not found
- `500` internal server error