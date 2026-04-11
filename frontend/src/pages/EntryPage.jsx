import { useNavigate } from 'react-router-dom';

function EntryPage() {
  const navigate = useNavigate();

  return (
    <div className="entry-page">
      <div className="entry-orb entry-orb-one" aria-hidden="true" />
      <div className="entry-orb entry-orb-two" aria-hidden="true" />
      <div className="entry-hero">
        <div className="entry-icon" aria-hidden="true">
          <span className="entry-icon-wheel entry-icon-wheel-left" />
          <span className="entry-icon-wheel entry-icon-wheel-right" />
        </div>
        <div className="entry-header">
          <p className="eyebrow">Campus transport made easier</p>
          <h1>OOU BusTracker</h1>
          <p>
            Track campus buses faster, check active routes, and help students
            move around OOU with less stress.
          </p>
        </div>
      </div>
      <div className="entry-highlight-card">
        <span className="entry-highlight-pill">Phase 1 UI Concept</span>
        <p>
          Clean navigation, map-ready layout, and a mobile-first foundation for
          the full OOU transport experience.
        </p>
      </div>
      <div className="entry-buttons">
        <button onClick={() => navigate('/student')} className="role-button">
          <span className="role-button-title">I am a Student</span>
          <span className="role-button-text">
            View routes and follow available buses around campus.
          </span>
        </button>
        <button
          onClick={() => navigate('/driver')}
          className="btn-secondary role-button"
        >
          <span className="role-button-title">I am a Driver</span>
          <span className="role-button-text">
            Choose your route and share your live status with students.
          </span>
        </button>
      </div>
    </div>
  );
}

export default EntryPage;
