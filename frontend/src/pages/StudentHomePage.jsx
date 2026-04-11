import BusInfoPanel from '../components/BusInfoPanel';

function StudentHomePage() {
  return (
    <div className="student-page">
      <div className="student-header">
        <div>
          <p className="section-label">Student View</p>
          <h2>Track Campus Buses</h2>
        </div>
        <select className="route-filter">
          <option value="">All Routes</option>
          <option value="route1">Route A -  school park to SUB</option>
          <option value="route2">Route B - Hostel to Faculty</option>
          <option value="route3">Route C - Campus Loop</option>
        </select>
      </div>
      <div className="map-area" style={{ position: 'relative' }}>
        <div className="map-floating-chip" aria-hidden="true">
          <span className="map-floating-dot" />
          Campus map preview
        </div>
        <div className="map-placeholder">
          <div className="map-mini-board" aria-hidden="true">
            <span className="map-stop map-stop-top" />
            <span className="map-stop map-stop-middle" />
            <span className="map-stop map-stop-bottom" />
            <span className="map-route-line" />
            <span className="map-mini-bus" />
          </div>
          <h3>Interactive campus map</h3>
          <p>Live bus positions and route paths will appear here.</p>
        </div>
        <BusInfoPanel
          routeName="Route A - School Park to SUB"
          status="Arriving"
          location="Near Lecture Hall"
          lastUpdated="2 mins ago"
          onClose={() => alert('closed')}
        />
      </div>
    </div>
  );
}

export default StudentHomePage;
