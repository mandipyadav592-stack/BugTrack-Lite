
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
