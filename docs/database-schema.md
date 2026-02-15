# Database Schema Design

## 1) User
- `_id`: ObjectId
- `name`: String, required, trim, min 2
- `email`: String, required, unique, lowercase
- `passwordHash`: String, required
- `roles`: [String], enum(`PATIENT`,`PHYSIO`,`ADMIN`), default [`PATIENT`]
- `isActive`: Boolean, default true
- `createdAt`: Date
- `updatedAt`: Date

## 2) TreatmentPlan
- `_id`: ObjectId
- `patientId`: ObjectId ref `User`, required
- `physioId`: ObjectId ref `User`, required
- `title`: String, required, max 120
- `diagnosis`: String, required, max 300
- `goals`: [String], default []
- `status`: String, enum(`DRAFT`,`ACTIVE`,`ARCHIVED`), default `ACTIVE`
- `exercises`: [ExerciseItem], min 1
- `createdAt`: Date
- `updatedAt`: Date

### ExerciseItem (subdocument)
- `name`: String, required, max 120
- `instructions`: String, required, max 1000
- `sets`: Number, min 1, max 20
- `reps`: Number, min 1, max 200
- `holdSeconds`: Number, min 0, max 600
- `frequency`: String, required, max 120
- `videoUrl`: String, optional, must be valid URL

## 3) PlanProgress
- `_id`: ObjectId
- `planId`: ObjectId ref `TreatmentPlan`, required
- `patientId`: ObjectId ref `User`, required
- `exerciseName`: String, required
- `completed`: Boolean, required, default true
- `painLevel`: Number, optional, min 0, max 10
- `notes`: String, optional, max 500
- `completedAt`: Date, required, default now
- `createdAt`: Date
- `updatedAt`: Date

## Relationships
- One `User` (physio/admin) -> many `TreatmentPlan`
- One `User` (patient) -> many `TreatmentPlan`
- One `TreatmentPlan` -> many `PlanProgress`

## Authorization Notes
- Patients can read only their own plans and create progress for their own plans.
- Physio/Admin can CRUD plans they own or are assigned to manage.