
# BugTrack Lite – Code0 AI Development Log

## Project Information

| Field | Details |
|---|---|
| Project Name | BugTrack Lite |
| Assessment | Frigga Cloud – Software Developer Intern |
| Technology Stack | MERN |
| AI Development Tool | Code0 VS Code Extension |
| Database | MongoDB Atlas |
| Backend | Node.js and Express.js |
| Frontend | React.js |

## 1. Introduction

This document records the use of Code0 during the development of BugTrack Lite.

Code0 was used as an AI-assisted development tool to understand project architecture, assist with implementation, identify issues and improve code quality.

All generated suggestions are reviewed and independently verified through practical development and testing.

---

## 2. Code0 Development Activities

### Activity 1: Project Architecture Review

**Status:** Completed

**Objective:**

Understand the existing MERN project structure and identify areas requiring improvement.

**How Code0 Was Used:**

Code0 inspected the existing repository and reviewed the Express server, MongoDB connection, environment variables, middleware and project architecture.

**Key Assistance:**

- Explained the responsibilities of backend files.
- Reviewed server.js and db.js.
- Identified missing CRUD functionality.
- Suggested improvements in validation and error handling.
- Recommended the next development steps.

**Independent Verification:**

- Verified the Express welcome endpoint.
- Tested the API health-check endpoint.
- Confirmed successful MongoDB Atlas connectivity.
- Reviewed the existing project structure.

**Outcome:**

Understood the backend architecture and identified the requirements for implementing CRUD operations.

**Screenshot:**

![Code0 Architecture Review](screenshots/activity-01-architecture-review.png)
**Status:** Completed



## Activity 2: Backend CRUD API Development

**Status:** Implementation and functional testing completed.

### Objective

To develop REST APIs for creating, retrieving, updating and deleting bug reports using Node.js, Express.js and MongoDB.

### How Code0 Was Used

Code0 assisted in implementing the backend CRUD functionality for BugTrack Lite.

It helped with:

1. Creating the bug controller.
2. Defining Express API routes.
3. Integrating the existing Mongoose Bug model.
4. Implementing create, read, update and delete operations.
5. Implementing input validation.
6. Handling invalid MongoDB IDs and missing records.
7. Implementing consistent error handling.

### Files Created and Modified

- `server/src/controllers/bugController.js`
- `server/src/routes/bugRoutes.js`
- `server/src/server.js`

### Independent Verification

I independently tested the backend APIs using Thunder Client.

The following operations were tested:

| Test | Expected HTTP Status |
|---|---:|
| Create a bug | 201 |
| Retrieve all bugs | 200 |
| Retrieve dashboard statistics | 200 |
| Retrieve a bug by ID | 200 |
| Update a bug | 200 |
| Delete a bug | 204 |
| Retrieve deleted bug | 404 |
| Create bug without title | 400 |
| Create bug with invalid priority | 400 |

I also verified that the backend communicated with MongoDB Atlas.

### Outcome

Successfully implemented the backend CRUD functionality and tested the major API operations.

The backend now supports bug creation, retrieval, updating, deletion, dashboard statistics and basic input validation.

### Screenshots – Backend Development and Testing

![Backend Code0 Development](screenshots/activity-02-backend-development.png)

![Create Bug API](screenshots/api-01-create-bug.png)

![Get All Bugs API](screenshots/api-02-get-all-bugs.png)

![Bug Statistics API](screenshots/api-03-bug-statistics.png)

![Update Bug API](screenshots/api-05-update-bug.png)

![Delete Bug API](screenshots/api-06-delete-bug.png)


### Activity 3: React Frontend Development

**Status:** Planned

**Objective:**

Build a responsive React dashboard for managing bug reports.

**How Code0 Was Used:**

To be documented after using Code0 for React component development and API integration.

**Independent Verification:**

To be documented after frontend testing.

**Outcome:**

To be updated after implementation.

---

### Activity 4: Debugging and Testing

**Status:** Planned

**Objective:**

Identify and resolve application errors and validate major workflows.

**How Code0 Was Used:**

To be documented after actual debugging and testing activities.

**Independent Verification:**

To include API testing, MongoDB verification and frontend workflow testing.

**Outcome:**

To be updated after testing.

---

### Activity 5: Final Code Review

**Status:** Planned

**Objective:**

Review code quality, maintainability, validation and security before submission.

**How Code0 Was Used:**

To be documented after the final Code0 review.

**Independent Verification:**

To include manual code review, production build and regression testing.

**Outcome:**

To be updated after final verification.

---

## 3. Overall Learning and Experience

Code0 was used as an AI-assisted development tool throughout the development of BugTrack Lite.

The development process focuses on understanding AI-generated code, reviewing suggestions, independently testing implementations and maintaining clean project architecture.

The objective is to improve development efficiency while maintaining an independent understanding of the complete application.

---

## 4. Evidence and Screenshots

All screenshots documenting actual Code0 development activities are maintained in the `docs/screenshots/` directory.

The screenshots provide supporting evidence of architecture review, backend implementation, frontend development, debugging and code review.
# BugTrack Lite – Code0 AI Development Log

## 1. Project Information

| Field | Details |
|---|---|
| Project Name | BugTrack Lite |
| Assessment | Frigga Cloud – Software Developer Intern |
| Project Type | Bug Tracking and Management Application |
| Technology Stack | MERN (MongoDB, Express.js, React.js, Node.js) |
| AI Development Tool | Code0 VS Code Extension |
| Database | MongoDB Atlas |
| Backend | Node.js and Express.js |
| Frontend | React.js with Vite |
| API Testing Tool | Thunder Client |
| Version Control | Git and GitHub |

---

## 2. Introduction

BugTrack Lite is a web-based bug tracking application developed using the MERN stack. It allows users to create, view, update, delete, search, and filter bug reports through a dashboard.

During development, I used the Code0 VS Code extension as an AI-assisted development tool to review the project structure, understand the existing code, generate frontend components, assist with backend development, and resolve selected coding issues.

I used the AI-generated suggestions as development assistance rather than accepting them blindly. I reviewed the generated code, made necessary corrections, and independently tested the application.

This document records the actual Code0-assisted activities performed during the development of BugTrack Lite.

---

## 3. AI Development Activities

### Activity 1: Project Architecture Review and Code Understanding

**Objective:** Understand the existing backend architecture and identify the main components required for a bug tracking application.

**Tool Used:** Code0 VS Code Extension

**Work Performed:**

- Used Code0 to review the existing Express.js backend structure.
- Examined the MongoDB connection configuration.
- Reviewed environment variable usage and middleware configuration.
- Asked Code0 to explain the responsibilities of the backend files.
- Reviewed the existing server and route organization.
- Identified the need for bug management APIs and appropriate validation.

**Files Reviewed:**

- `server/src/server.js`
- `server/src/config/db.js`
- `server/package.json`
- Backend route and model directories.

**Result:**

The review helped me understand how the Express server, MongoDB connection, routes, controllers, and middleware work together.

I used this understanding to organize the backend development process.

**Independent Verification:**

- Started the backend server.
- Checked the server response.
- Verified the MongoDB connection.
- Inspected the backend project structure.

**Status:** Completed

---

### Activity 2: Backend API and CRUD Development

**Objective:** Develop the backend functionality required to manage bug reports.

**Tool Used:** Code0 VS Code Extension

**Work Performed:**

Used Code0 to assist with backend development and understand the implementation of:

- MongoDB Mongoose bug model.
- Express.js route handling.
- Controller functions for bug management.
- Create, Read, Update, and Delete operations.
- Request validation and error handling.
- Invalid MongoDB ID handling.
- Handling records that do not exist.

**Main Files Involved:**

- `server/src/models/Bug.js`
- `server/src/controllers/bugController.js`
- `server/src/routes/bugRoutes.js`
- `server/src/server.js`

**Implemented API Endpoints:**

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/bugs` | Retrieve all bugs |
| GET | `/api/bugs/stats` | Retrieve bug statistics |
| GET | `/api/bugs/:id` | Retrieve a specific bug |
| POST | `/api/bugs` | Create a new bug |
| PATCH | `/api/bugs/:id` | Update an existing bug |
| DELETE | `/api/bugs/:id` | Delete a bug |

**Independent API Testing:**

I tested the backend endpoints using Thunder Client.

| Test Case | Expected/Observed HTTP Status |
|---|---:|
| Create a bug | 201 |
| Retrieve all bugs | 200 |
| Retrieve bug statistics | 200 |
| Retrieve a bug by ID | 200 |
| Update a bug | 200 |
| Delete a bug | 204 |
| Retrieve a deleted/non-existing bug | 404 |
| Submit a bug without a required title | 400 |
| Submit an invalid priority | 400 |

**Result:**

The backend CRUD functionality was implemented and manually tested. The API returned the expected status codes for the tested operations.

**Status:** Completed

---

### Activity 3: React Frontend and Dashboard Development

**Objective:** Build the frontend interface and connect it to the backend APIs.

**Tool Used:** Code0 VS Code Extension

**Work Performed:**

Used Code0 to assist with generating and developing React dashboard components.

The frontend work included:

- Dashboard layout.
- Navigation bar.
- Sidebar.
- Search and filter interface.
- Bug statistics cards.
- Bug listing table.
- Bug creation and editing form.
- API service integration.

**Frontend Components Involved:**

- `Dashboard.jsx`
- `Navbar.jsx`
- `Sidebar.jsx`
- `FilterBar.jsx`
- `StatsCards.jsx`
- `BugTable.jsx`
- `BugForm.jsx`
- `App.jsx`
- `bugService.js`

**Frontend Functionality:**

- Display bug reports from the backend.
- Create new bug reports.
- Edit existing bug reports.
- Delete bug reports.
- Search bug records.
- Filter bug records.
- Display bug statistics.
- Show loading and error states.
- Provide a responsive dashboard interface.

**API Integration:**

The React frontend communicates with the Express backend using Axios.

The API base URL is configured through the frontend environment variable:

`VITE_API_URL=http://localhost:5000/api`

**Independent Verification:**

- Started the React development server.
- Opened the dashboard in the browser.
- Verified that bug records were displayed.
- Checked the frontend and backend API communication.
- Tested the available dashboard operations.

**Result:**

The React dashboard was successfully displayed and connected to the backend.

**Status:** Completed

---

### Activity 4: Debugging, Code Corrections and Testing

**Objective:** Identify and resolve frontend issues and verify the application's functionality.

**Tool Used:** Code0 VS Code Extension, along with manual debugging and other development assistance.

**Work Performed:**

During frontend development, some issues were identified and corrected.

Examples included:

- Resolving an undefined `searchTerm` reference.
- Correcting JSX attribute usage, including `class` to `className`.
- Reviewing unused imports and unnecessary code.
- Correcting component references and frontend integration issues.
- Reviewing React component behavior and API communication.
- Checking the frontend build and lint results.

Code0 assisted with selected debugging and code corrections. Other changes were also completed through manual development and GitHub Copilot assistance. These tools are not being counted as Code0 activities.

**Independent Verification:**

The following checks were performed:

| Verification | Result |
|---|---|
| Frontend dashboard loading | Passed |
| Create bug functionality | Tested |
| Edit bug functionality | Tested |
| Delete bug functionality | Tested |
| Search functionality | Tested |
| Filter functionality | Tested |
| Data persistence through backend/database | Tested |
| Responsive layout | Tested |
| Frontend production build | Passed |
| Frontend lint check | Passed |

The frontend production build completed successfully, and the lint check reported zero warnings and zero errors.

**Result:**

The identified issues were addressed, and the application was checked through functional testing and frontend quality checks.

**Status:** Completed

---

## 4. Overall Learning from Code0

Using Code0 during this project helped me:

1. Understand an existing MERN project structure.
2. Understand the relationship between routes, controllers, models, and database operations.
3. Develop and review backend CRUD functionality.
4. Generate and organize React frontend components.
5. Identify and resolve selected frontend coding issues.
6. Understand API integration between React and Express.
7. Review code suggestions instead of accepting generated code without verification.
8. Improve my debugging and development workflow.

The experience helped me understand how AI-assisted development tools can support software development while keeping the developer responsible for reviewing, testing, and validating the final implementation.

---

## 5. AI Tool Usage and Developer Responsibility

Code0 was used as an AI-assisted development tool during selected stages of this project.

I reviewed the generated suggestions and made corrections wherever required. I also used manual coding, browser testing, Thunder Client, and GitHub Copilot during development.

I independently verified the backend API responses, frontend functionality, production build, and lint results.

The final application was not considered complete simply because an AI tool generated code. Testing and verification were performed to check the actual behavior of the application.

---

## 6. Screenshot Evidence

The following screenshots are maintained in the project documentation directory:

`docs/screenshots/`

### Architecture and Development Evidence

- `activity-01-architecture-1.png`
- `activity-01-architecture-2.png`
- `activity-01-architecture-3.png`
- `activity-01-architecture-4.png`
- `activity-01-architecture-5.png`
- `activity-01-architecture-6.png`
- `activity-01-architecture-7.png`
- `activity-02-architecture-1.png`
- `activity-02-architecture-2.png`
- `activity-02-architecture-3.png`
- `activity-02-architecture-4.png`
- `activity-02-architecture-5.png`
- `activity-02-architecture-6.png`
- `activity-02-architecture-7.png`
- `activity-02-architecture-8.png`
- `activity-02-architecture-9.png`

### API Testing Evidence

- `api-01-create-bug.png`
- `api-02-get-all-bugs.png`
- `api-03-bug-statistics.png`
- `api-04-get-bug-by-id.png`
- `api-06-delete-bug.png`
- `api-07-verify-deletion.png`
- `api-08-invalid-title.png`
- `api-09-invalid-priority.png`

These filenames are based on the screenshots identified during project development. Keep only references that match the files actually present in the directory.

---

## 7. Conclusion

BugTrack Lite provided practical experience in developing a full-stack web application using MongoDB, Express.js, React.js, and Node.js.

Code0 assisted with selected architecture reviews, backend development, frontend component development, and debugging activities.

Through this project, I gained experience in REST API development, database integration, React component organization, API testing, debugging, and AI-assisted software development.

The project helped me understand that AI tools can improve development productivity, but code review, independent testing, and developer responsibility remain essential.

**Project:** BugTrack Lite  
**Assessment:** Frigga Cloud – Software Developer Intern  
**Documentation:** Code0 AI Development Log  
