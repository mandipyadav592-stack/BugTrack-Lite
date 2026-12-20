import { useState } from "react";

const PRIORITIES = ["Low", "Medium", "High"];
const STATUSES = ["Open", "In Progress", "Resolved"];

export default function BugForm({ mode = "create", initialBug = null, onSave, onCancel }) {
  /* Pre-fill fields when editing an existing bug */
  const [title, setTitle] = useState(initialBug ? initialBug.title : "");
  const [description, setDescription] = useState(initialBug ? initialBug.description : "");
  const [priority, setPriority] = useState(initialBug ? initialBug.priority : "Medium");
  const [status, setStatus] = useState(initialBug ? initialBug.status : "Open");

  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError("");

    /* Basic client-side validation (mirrors backend rules) */
    if (!title.trim()) {
      setValidationError("Title is required.");
      return;
    }
    if (!description.trim()) {
      setValidationError("Description is required.");
      return;
    }

    let payload;
    if (mode === "edit" && initialBug) {
      /* Partial update: only send the fields that actually changed */
      payload = {};
      if (title.trim() !== initialBug.title) payload.title = title.trim();
      if (description.trim() !== initialBug.description) payload.description = description.trim();
      if (priority !== initialBug.priority) payload.priority = priority;
      if (status !== initialBug.status) payload.status = status;

      if (Object.keys(payload).length === 0) {
        setValidationError("No changes to save.");
        return;
      }
    } else {
      /* Create: send the full object */
      payload = { title: title.trim(), description: description.trim(), priority, status };
    }

    setSubmitting(true);
    try {
      await onSave(payload);
    } catch (err) {
      setValidationError(err.response?.data?.message || err.message || "Failed to save bug.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bug-form" noValidate>
      <h2>{mode === "edit" ? "Edit Bug" : "Report New Bug"}</h2>
      {validationError && <p className="bug-form__error" role="alert">{validationError}</p>}

      <div className="form-group">
        <label htmlFor="bug-title">Title *</label>
        <input
          id="bug-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Short summary of the bug"
          maxLength={100}
        />
      </div>

      <div className="form-group">
        <label htmlFor="bug-description">Description *</label>
        <textarea
          id="bug-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Steps to reproduce, expected vs actual behaviour..."
          rows={4}
        />
      </div>

      <div className="form-group">
        <label htmlFor="bug-priority">Priority</label>
        <select id="bug-priority" value={priority} onChange={(e) => setPriority(e.target.value)}>
          {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="bug-status">Status</label>
        <select id="bug-status" value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="bug-form__actions">
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? "Saving…" : mode === "edit" ? "Save Changes" : "Add Bug"}
        </button>
        <button type="button" className="btn btn--secondary" onClick={onCancel} disabled={submitting}>
          Cancel
        </button>
      </div>
    </form>
  );
}