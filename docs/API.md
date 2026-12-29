# BugTrack Lite API Reference

Base URL for local development: `http://localhost:5000`

All API routes use JSON except the `DELETE` success response, which is empty.

## Health and welcome

### `GET /`

Example response:

```json
{
  "success": true,
  "message": "Welcome to BugTrack Lite API"
}
```

### `GET /api/health`

Returns a server health message and timestamp. This confirms the Express process responds; it does not independently prove database query health.

## Bug resource

A bug document has these fields:

| Field | Type | Required on create | Allowed values / behaviour |
|---|---|---:|---|
| `_id` | ObjectId string | Generated | MongoDB document ID |
| `title` | String | Yes | Trimmed; maximum 100 characters |
| `description` | String | Yes | Trimmed |
| `priority` | String | No | `Low`, `Medium`, `High`; default `Medium` |
| `status` | String | No | `Open`, `In Progress`, `Resolved`; default `Open` |
| `createdAt` | Date | Generated | Mongoose timestamp |
| `updatedAt` | Date | Generated | Mongoose timestamp |

## Endpoints

### `GET /api/bugs`

Returns an array of bug documents.

### `GET /api/bugs/stats`

Returns aggregate counts.

Example response (counts are illustrative):

```json
{
  "totalBugs": 8,
  "statusCounts": {
    "Open": 3,
    "In Progress": 2,
    "Resolved": 3
  },
  "priorityCounts": {
    "Low": 2,
    "Medium": 4,
    "High": 2
  }
}
```

### `GET /api/bugs/:id`

Returns one bug document for a valid existing MongoDB ObjectId.

### `POST /api/bugs`

Create a bug.

Request:

```json
{
  "title": "Login button is unresponsive",
  "description": "Clicking the login button does not submit the form.",
  "priority": "High",
  "status": "Open"
}
```

A successful request returns `201 Created` and the saved document. If priority or status is omitted, the model defaults are applied.

### `PATCH /api/bugs/:id`

Updates one or more allowed fields. At least one field must be provided.

Request:

```json
{
  "status": "In Progress",
  "priority": "Medium"
}
```

Allowed update fields: `title`, `description`, `priority`, `status`.

A successful request returns `200 OK` and the updated document.

### `DELETE /api/bugs/:id`

Deletes an existing bug. Success returns `204 No Content` with an empty response body.

## Validation and errors

The controller validates required title and description, accepted priority/status values, and MongoDB ObjectId syntax.

Common outcomes:

| Status | Meaning |
|---|---|
| 200 | Successful read or update |
| 201 | Bug created |
| 204 | Bug deleted |
| 400 | Invalid ID, missing/invalid fields, or empty update body |
| 404 | Bug ID is valid but no matching document exists |
| 500 | Unexpected server error |

Example validation error:

```json
{
  "message": "Title is required"
}
```

Error response shape may vary by the validation path: controller validation commonly returns a `message`; the global Express error handler returns `success: false` and `message`.

## Try with curl

List bugs:

```bash
curl http://localhost:5000/api/bugs
```

Create a bug:

```bash
curl -X POST http://localhost:5000/api/bugs \
  -H "Content-Type: application/json" \
  -d '{"title":"Search issue","description":"Search results do not refresh","priority":"Medium","status":"Open"}'
```

Get statistics:

```bash
curl http://localhost:5000/api/bugs/stats
```

Replace `:id` with the `_id` returned by MongoDB when testing get, update, and delete operations.
