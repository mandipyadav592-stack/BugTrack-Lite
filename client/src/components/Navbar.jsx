export default function Navbar({ onAddBug }) {
  return (
    <header className="header">
      <div className="header__brand">BugTrack Lite</div>
      <div className="header__actions">
        <button type="button" className="btn btn--primary" onClick={onAddBug}>
          + Add Bug
        </button>
      </div>
    </header>
  );
}