# CareTrack MRMS

CareTrack is a coursework application for managing clinic records. The React client uses an Express API with role-based access control. MongoDB stores the patient, doctor, and diagnosis records.

Run `npm install` from the repository root. Copy the example environment files for the client and server, configure a development database and JWT secret, then run `npm run dev`. Use synthetic data for demonstrations.

## Repository Structure

```text
health-harmony-hub/
  client/
    src/    React, TanStack Start, Vite frontend source
  server/
    src/    Express, MongoDB, Mongoose API source
```

The root `package.json` is a workspace coordinator. Frontend dependencies live in `client/package.json`; backend dependencies live in `server/package.json`.

## Setup

Install all workspace dependencies from the repository root:

```bash
npm install
```

Create environment files:

```bash
cp client/.env.example client/.env
cp server/.env.example server/.env
```

Use these default local values:

```bash
# client/.env
VITE_API_URL=http://localhost:5000/api

# server/.env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/caretrack_mrms
JWT_SECRET=change-this-development-secret
GMAIL_USER=your.gmail.address@gmail.com
GMAIL_APP_PASSWORD=your-gmail-app-password
MAIL_FROM=Medicore Control <your.gmail.address@gmail.com>
```

Forgot password emails use Gmail SMTP. Create a Gmail App Password, then place it in
`server/.env` as `GMAIL_APP_PASSWORD`. If these values are missing in development, the API logs
and returns the temporary password instead of sending email.

Seed demo data:

```bash
npm run server:seed
```

Run the frontend and API together:

```bash
npm run dev
```

The frontend runs with Vite. The API runs at `http://localhost:5000/api`.

## Useful Commands

```bash
npm run client:dev
npm run server:dev
npm run build
npm run lint
```

## Demo Accounts

| Role          | Email               | Password    |
| ------------- | ------------------- | ----------- |
| Administrator | `admin@clinic.com`  | `admin123`  |
| Clinician     | `doctor@clinic.com` | `doctor123` |
| Receptionist  | `front@clinic.com`  | `front123`  |

## API Summary

All protected routes require `Authorization: Bearer <token>`.

| Method          | Route               | Access                                 |
| --------------- | ------------------- | -------------------------------------- |
| GET             | `/api/health`       | Public                                 |
| POST            | `/api/auth/login`   | Public                                 |
| GET             | `/api/auth/me`      | Authenticated                          |
| GET             | `/api/doctors`      | Authenticated                          |
| POST/PUT/DELETE | `/api/doctors`      | Administrator                          |
| GET             | `/api/patients`     | Authenticated                          |
| POST            | `/api/patients`     | Administrator, Receptionist            |
| PUT             | `/api/patients/:id` | Administrator, Clinician, Receptionist |
| DELETE          | `/api/patients/:id` | Administrator                          |
| GET             | `/api/diagnoses`    | Authenticated                          |
| POST/PUT/DELETE | `/api/diagnoses`    | Administrator, Clinician               |
| GET             | `/api/activity`     | Authenticated                          |

## ERD And Data Dictionary

Relationships:

- One Doctor has many Patients.
- One Patient belongs to one Doctor.
- One Patient has many Diagnoses.
- One Diagnosis belongs to one Patient.

Core collections:

- `users`: name, email, passwordHash, role.
- `doctors`: name, specialty, department, email, phone, license, yearsExperience, status.
- `patients`: name, gender, dob, bloodType, email, phone, address, doctor, status, createdAt.
- `diagnoses`: patient, icdCode, title, severity, notes, createdAt.
- `activities`: who, action, target, at.
