export default function FilterBar({ status, priority, onChange }) {
  return (
    <div className="filter-bar">
      <select
        className="filter-input"
        value={status}
        onChange={(e) => onChange(e.target.value, priority)}
      >
        <option value="">Status: All</option>
        <option value="Open">Open</option>
        <option value="In Progress">In Progress</option>
        <option value="Resolved">Resolved</option>
      </select>

      <select
        className="filter-input"
        value={priority}
        onChange={(e) => onChange(status, e.target.value)}
      >
        <option value="">Priority: All</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>
  );
}