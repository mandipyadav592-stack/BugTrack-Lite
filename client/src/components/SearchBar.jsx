export default function SearchBar({ value, onChange }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Search bugs by title or description..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}