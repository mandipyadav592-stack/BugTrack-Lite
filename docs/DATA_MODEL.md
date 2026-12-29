# BugTrack Lite — Data Model and Request Flow

## Bug entity

The current backend defines one Mongoose model: `Bug`.

```mermaid
erDiagram
    BUG {
        ObjectId _id PK
        string title "required, max 100"
        string description "required"
        string priority "Low, Medium, High"
        string status "Open, In Progress, Resolved"
        datetime createdAt
        datetime updatedAt
    }
```

There are no user, team, assignment, or comment entities in the current schema.

## Field rules

- `title`: required string, trimmed, maximum 100 characters.
- `description`: required string, trimmed.
- `priority`: enum `Low`, `Medium`, `High`; defaults to `Medium`.
- `status`: enum `Open`, `In Progress`, `Resolved`; defaults to `Open`.
- Mongoose timestamps automatically maintain `createdAt` and `updatedAt`.

## Request flow

```mermaid
sequenceDiagram
    participant Browser
    participant React
    participant Express
    participant Controller
    participant Mongoose
    participant MongoDB

    Browser->>React: User action
    React->>Express: Axios HTTP request
    Express->>Controller: Route handler
    Controller->>Controller: Validate payload / ID
    Controller->>Mongoose: Query or mutation
    Mongoose->>MongoDB: Database operation
    MongoDB-->>Mongoose: Result
    Mongoose-->>Controller: Document / aggregate
    Controller-->>React: JSON response and HTTP status
    React-->>Browser: Update dashboard
```

## Statistics

The statistics endpoint:
1. Counts all bug documents.
2. Groups documents by `status`.
3. Groups documents by `priority`.
4. Returns the total and both grouped count maps.

The API currently calculates statistics from stored MongoDB documents; it does not use a separate analytics warehouse.
