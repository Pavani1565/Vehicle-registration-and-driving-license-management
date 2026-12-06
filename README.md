# Vehicle Registration and Driving License Management System (VRDLMS)

A responsive React + TypeScript client and Express + TypeScript REST API backed by PostgreSQL and Prisma. This is an **academic demonstration project**, not an official government service. The payment flow is simulated; it does not collect card details or charge money. Generated certificates are watermarked in their text as demonstration documents and are not legally valid.

## Requirements

- Windows 10/11, VS Code
- Node.js 20+ and npm
- PostgreSQL 14+

## Setup (Windows PowerShell)

1. Extract the ZIP and open the `vrlms` folder in VS Code.
2. Create a PostgreSQL database named `vrlms` (for example, using pgAdmin).
3. Copy `.env.example` to `server/.env` and update `DATABASE_URL` with your PostgreSQL username/password. Set a long random `JWT_SECRET` (at least 32 characters). Keep this file private.
4. Install dependencies from the project root:

   ```powershell
   npm install
   npm install --prefix server
   npm install --prefix client
   ```

5. Generate Prisma Client, create the database tables, and seed demo data:

   ```powershell
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```

6. Start the API and web client in separate terminals:

   ```powershell
   npm run dev:server
   npm run dev:client
   ```

7. Open <http://localhost:5173>. API health check: <http://localhost:4000/api/health>.

## Demo accounts

- Administrator: `admin@vrlms.demo` / `Admin@12345`
- Citizen: `citizen@vrlms.demo` / `Citizen@12345`

Change these passwords for any shared demonstration. Seed is repeatable and does not reset existing users' passwords.

## Build and tests

From the root:

```powershell
npm run build
npm test
npm run verify
```

Prisma schema validation:

```powershell
npm run db:validate --prefix server
```

A live database connection is required for `db:push`, `db:seed`, and database-backed API workflows. Configure PostgreSQL and `.env` before running them. `npm run verify` performs a dependency-free static project structure and route/security check.

## Implemented workflows

- Citizen registration/login and administrator login, bcrypt password hashes, JWT auth, role-protected endpoints.
- Citizen dashboard, profile view, six application categories, application tracking/history, document upload/download (PDF/JPEG/PNG, size-limited), and status decisions.
- Demo payment transactions, payment history, notifications/read state, driving-test slot availability and citizen booking, admin result recording endpoint, demo certificate PDF generation after approval.
- Admin citizen access management, application review/approval/rejection/correction, live database-derived summary metrics, CSV report export, and activity-log view.
- Responsive public landing page and dashboard layout.

## API overview

All endpoints are under `/api`. Protected endpoints require `Authorization: Bearer <token>`.

- `POST /auth/register`, `POST /auth/login`, `GET /auth/me`
- `GET /dashboard`, `GET|POST /applications`, `GET /applications/:id`, `PATCH /applications/:id/status`
- `POST /applications/:id/documents`, `GET /documents/:id/download`
- `POST|GET /payments`
- `GET /appointments/slots`, `POST /appointments`, `PATCH /appointments/:id/result`
- `GET /notifications`, `PATCH /notifications/:id/read`
- Admin: `GET /admin/citizens`, `PATCH /admin/citizens/:id`, `GET /admin/analytics`, `GET /admin/reports.csv`, `GET /admin/activity-logs`
- `GET /certificates/:applicationId`

## Configuration

- API `.env` is read from the server working directory. `DATABASE_URL`, `JWT_SECRET`, `PORT`, `CLIENT_URL`, `UPLOAD_DIR`, and `MAX_FILE_SIZE_MB` are supported.
- Optional client `.env`: `VITE_API_URL=http://localhost:4000/api`.
- Uploaded files are stored under `server/uploads` when the server is launched from the `server` folder.

## Known limitations / demonstration scope

- Payments are simulated and always create a demo-success transaction; there is no external payment provider.
- Certificate PDFs are explicitly demonstration-only, not official RCs or driving licences.
- Appointment capacity is currently a fixed five bookings per date/time; the administrator slot-capacity editor and rescheduling/cancellation UI are not included.
- Driving-test result recording is available through the protected API; a dedicated admin result-entry screen is not included.
- The profile page is a read-only profile view; profile editing is not included.
- Admin analytics are database-derived summary totals; advanced time-series charts, PDF report export, and fee-structure management UI are not included.
- Uploads are validated by MIME type and size; production deployment should add malware scanning, private object storage, audit/retention policy, HTTPS, stronger operational controls, and legal review.
- This project is a college demonstration and must not be used to process real identity documents or official applications.
