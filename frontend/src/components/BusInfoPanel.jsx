function BusInfoPanel({ routeName, status, location, lastUpdated, onClose }) {
  const statusClass =
    status === 'On Time'
      ? 'status-on-time'
      : status === 'Arriving'
        ? 'status-arriving'
        : status === 'Delayed'
          ? 'status-delayed'
          : 'status-offline';

  return (
    <div className="bus-info-panel">
      <button className="bus-info-close" onClick={onClose}>
        x
      </button>
      <p className="bus-info-label">Active bus</p>
      <h3 className="bus-info-route">{routeName}</h3>
      <p className={`bus-info-status ${statusClass}`}>
        <span className={`status-dot ${statusClass}`} />
        {status}
      </p>
      <p className="bus-info-location">{location}</p>
      <p className="bus-info-updated">Last updated: {lastUpdated}</p>
    </div>
  );
}

export default BusInfoPanel;
