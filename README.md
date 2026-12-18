# CampusFix

CampusFix is a full-stack campus issue reporting platform that helps students submit and track maintenance or infrastructure complaints and enables staff or administrators to review and update them.

## Features

- Student registration and login with JWT authentication
- Student-specific sign-in and department selection during registration
- Protected dashboard routes
- Complaint creation with category and priority
- Complaint search and status filtering
- Live complaint statistics
- Student complaint deletion
- Staff/admin complaint review and status updates
- MongoDB-backed persistent storage
- Responsive sketchbook-inspired sign-in, dashboard, and complaint-reporting interface
- API validation and role-based authorization

## Technologies

- Frontend: React.js, Vite, React Router, Axios, Lucide React
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JSON Web Tokens, bcryptjs

## Architecture

```text
CampusFix/
├── frontend/
│   ├── src/pages/
│   ├── src/components/
│   ├── src/services/
│   └── src/App.jsx
└── backend/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── test/
    └── server.js
```

The frontend calls REST APIs through a shared Axios client. Express validates and authorizes requests, then Mongoose stores users and complaints in MongoDB.

## Setup

### Requirements

- Node.js 18 or newer
- npm
- MongoDB local instance or MongoDB Atlas

### Backend

```powershell
cd backend
Copy-Item .env.example .env
npm install
```

Update `backend/.env` with your MongoDB URI and a strong JWT secret.

```powershell
npm start
```

The API runs at `http://localhost:5000`.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The API client defaults to `http://localhost:5000`. Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL` if the backend runs at a different address. The backend accepts local Vite origins on `localhost` and `127.0.0.1`; set `CLIENT_URL` to the exact frontend origin for a deployed frontend.

## Testing

Run the frontend build and lint checks:

```powershell
cd frontend
npm run lint
npm run build
```

Run backend tests:

```powershell
cd backend
npm test
```

Before submission, manually test registration, login, complaint submission, search/filtering, logout, role-restricted API access, and staff status updates.

## Main API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/complaints`
- `GET /api/complaints/my`
- `GET /api/complaints`
- `PATCH /api/complaints/:id`
- `DELETE /api/complaints/:id`
- `GET /api/health`

## Demonstration

1. Register a student account.
2. Sign in and open the dashboard.
3. Raise a complaint using the complaint form.
4. Search or filter the complaint from the dashboard.
5. Log in with a staff/admin account to review and update its status.
6. Verify that changes persist after refreshing or logging in again.

For a video submission, record the browser workflow, MongoDB document creation, and API health response.

## AI Development Experience

This project was developed with AI-assisted coding and debugging. The submission environment did not expose the Code0 VS Code extension, so the agent could not claim direct Code0 invocation or tool access.

Install Code0 in VS Code from https://marketplace.visualstudio.com/items?itemName=frigga.code0 and repeat these development activities for submission evidence:

1. **Application understanding:** Ask Code0 to summarize the Express routes and React dashboard data flow.
2. **Complaint workflow:** Use Code0 to review the complaint form, API route, controller, and Mongoose model.
3. **Debugging:** Ask Code0 to trace authentication or MongoDB connection failures and independently verify fixes with curl/Postman and server logs.
4. **Refactoring:** Ask Code0 to identify repeated API and dashboard logic, then verify its suggestions and apply only repository-compatible changes.
5. **Testing:** Ask Code0 to propose edge cases for registration, complaint validation, authorization, and status updates, followed by independent test execution.

## Known Limitations

- Staff/admin accounts cannot be created from the public registration UI and must be inserted or assigned in MongoDB.
- Complaint comments and file attachments are not included.
- The dashboard does not provide real-time notifications.
- The public deployment URL and final GitHub URL must be added after publishing.
- Email delivery and external maintenance-provider integrations are not implemented.

## Security Before Publishing

Do not commit `backend/.env` or real credentials. Replace the MongoDB URI and JWT secret with private values, and rotate any credential that was previously shared or committed.
