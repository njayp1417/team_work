import { useState } from 'react';

function DriverPanelPage() {
  const [isOnline, setIsOnline] = useState(false);
  const driverStatus = isOnline ? 'Active' : 'Offline';

  return (
    <div className="driver-page">
      <div className="driver-shell">
        <p className="section-label">Driver Control</p>
        <h2>Driver Panel</h2>
        <p className="driver-subtitle">
          Select your route, go online, and let students know your bus is active.
        </p>
        <div className="driver-status-banner">
          <span
            className={`driver-status-indicator ${
              isOnline ? 'driver-status-indicator-active' : ''
            }`}
            aria-hidden="true"
          />
          Status: {driverStatus}
        </div>

        {!isOnline ? (
          <div className="driver-card">
            <div className="driver-form">
              <label>Select Your Route</label>
              <select className="route-select">
                <option value="">-- Choose Route --</option>
                <option value="route1">Route A - school park to SUB</option>
                <option value="route2">Route B - Hostel to Faculty</option>
                <option value="route3">Route C - Campus Loop</option>
              </select>
              <button onClick={() => setIsOnline(true)}>Go Online</button>
            </div>
          </div>
        ) : (
          <div className="driver-card driver-active">
            <p className="status-live">
              <span className="live-dot" aria-hidden="true" />
              You are live
            </p>
            <p className="driver-live-badge">Route A - School Park to SUB</p>
            <p>Your location is being shared with students in real time.</p>
            <button className="btn-danger" onClick={() => setIsOnline(false)}>
              Go Offline
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DriverPanelPage;
