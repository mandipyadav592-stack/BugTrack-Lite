# BugTrack Lite — MERN Bug Tracking Application

A full-stack bug tracking dashboard built with **MongoDB, Express, React, and Node.js**. It helps users create, review, search, filter, update, and delete bug reports while tracking issue status, priority, and dashboard statistics.

[Source code](https://github.com/mandipyadav592-stack/BugTrack-Lite) · [API documentation](docs/API.md) · [Data model](docs/DATA_MODEL.md) · [Development log](AI-Development-Log.md)

## Highlights

- Create, read, update, and delete bug reports.
- Track status: `Open`, `In Progress`, and `Resolved`.
- Set priority: `Low`, `Medium`, or `High`.
- Search and filter bug records in the dashboard.
- View aggregate counts by status and priority.
- Persist records in MongoDB.
- Validate required fields, enum values, and MongoDB document IDs.
- Responsive React dashboard.

## Screenshots

### Dashboard and architecture evidence

The repository includes architecture/development evidence in [docs/screenshots](docs/screenshots/).

### API testing evidence

**Create a bug**

![Create bug API request](docs/screenshots/api-01-create-bug.png)

**Retrieve all bugs**

![Get all bugs API response](docs/screenshots/api-02-get-all-bugs.png)

**Dashboard statistics**

![Bug statistics API response](docs/screenshots/api-03-bug-statistics.png)

**Validation example**

![Invalid title validation response](docs/screenshots/api-08-invalid-title.png)

More API evidence: [screenshots directory](docs/screenshots/).

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Styling and icons | CSS, Lucide React |
| API client | Axios |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Security and middleware | Helmet, CORS, Morgan |
| Quality checks | Oxlint, Vite production build |
| Development | Git, GitHub, Nodemon |

## Architecture

```mermaid
flowchart LR
    U[User] --> UI[React Dashboard]
    UI --> AX[Axios API Client]
    AX --> API[Express REST API]
    API --> MW[Helmet / CORS / JSON]
    MW --> ROUTES[Bug Routes]
    ROUTES --> CTRL[Bug Controller]
    CTRL --> MODEL[Mongoose Bug Model]
    MODEL --> DB[(MongoDB)]
    CTRL --> STATS[Aggregation for Statistics]
    STATS --> DB
    DB --> MODEL --> CTRL --> API --> AX --> UI
```

The API uses a controller/model separation. See [Data model and request flow](docs/DATA_MODEL.md) for more detail.

## Project structure

```text
BugTrack-Lite/
├── client/
│   └── src/
│       ├── components/       # Dashboard UI components
│       ├── pages/            # Dashboard page
│       ├── services/         # Axios API service
│       └── App.jsx
├── server/
│   └── src/
│       ├── config/            # MongoDB connection
│       ├── controllers/       # Bug CRUD and statistics logic
│       ├── models/            # Mongoose schemas
│       ├── routes/            # REST API routes
│       └── server.js
├── docs/
│   ├── screenshots/
│   ├── API.md
│   └── DATA_MODEL.md
├── .github/workflows/         # CI checks
├── AI-Development-Log.md
└── README.md
```

## Run locally

### Prerequisites

- Node.js and npm
- MongoDB Atlas connection string or a local MongoDB instance
- Git

### 1. Clone

```bash
git clone https://github.com/mandipyadav592-stack/BugTrack-Lite.git
cd BugTrack-Lite
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
```

Start the API:

```bash
npm run dev
```

The API listens on `http://localhost:5000` after MongoDB connects.

### 3. Configure the frontend

In a second terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start Vite:

```bash
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## API overview

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | API welcome response |
| GET | `/api/health` | Server health response |
| GET | `/api/bugs` | List bugs |
| GET | `/api/bugs/stats` | Aggregate bug statistics |
| GET | `/api/bugs/:id` | Get one bug |
| POST | `/api/bugs` | Create a bug |
| PATCH | `/api/bugs/:id` | Partially update a bug |
| DELETE | `/api/bugs/:id` | Delete a bug |

See [API documentation](docs/API.md) for example payloads, response shapes, and validation behaviour.

## Quality checks

The frontend includes these local checks:

```bash
cd client
npm ci
npm run lint
npm run build
```

A GitHub Actions workflow runs the frontend lint and production build checks on pushes and pull requests. The backend has been manually exercised with API requests during development; automated backend integration tests are not yet configured.

## Configuration and security

- Keep MongoDB credentials in `server/.env`.
- Keep the frontend API URL in `client/.env`.
- Do not commit real secrets or environment files.
- The repository `.gitignore` excludes `.env`, dependency folders, build output, and logs.
- The current API does not implement user authentication or role-based access.

## Known limitations and next steps

- Add automated backend tests using an isolated test database.
- Add authentication and role-based permissions if multi-user access is required.
- Add bug assignment, comments, and activity history.
- Capture and add a clean dashboard screenshot.
- Deploy the frontend and API and document a verified live demo.

## Development transparency

This project was developed with a mix of manual coding and AI-assisted tools. The [AI development log](AI-Development-Log.md) records the assistance and verification process.

---

**Built to practise full-stack development, REST API design, MongoDB persistence, and frontend/backend integration.**
