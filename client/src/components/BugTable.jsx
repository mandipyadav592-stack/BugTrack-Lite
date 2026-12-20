export default function BugTable({ bugs, onEdit, onDelete }) {
  if (!bugs || bugs.length === 0) {
    return <p className="bug-table__empty">No bugs to show.</p>;
  }

  return (
    <div className="bug-table__wrapper">
      <table className="bug-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bugs.map((bug) => (
            <tr key={bug._id}>
              <td className="bug-table__title">{bug.title}</td>
              <td className="bug-table__description">{bug.description}</td>
              <td>
                <span className={`badge badge--${bug.status.replace(/\s+/g, "-").toLowerCase()}`}>
                  {bug.status}
                </span>
              </td>
              <td>
                <span className={`badge badge--${bug.priority.toLowerCase()}`}>
                  {bug.priority}
                </span>
              </td>
              <td>
                <button
                  type="button"
                  className="btn btn--small"
                  onClick={() => onEdit(bug)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn--small btn--danger"
                  onClick={() => onDelete(bug._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}