function ResponsePanel({ response }) {
  const getStatusColor = (status) => {
    if (status >= 200 && status < 300) return '#10b981';
    if (status >= 300 && status < 400) return '#3b82f6';
    if (status >= 400 && status < 500) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="response-section">
      <div className="response-header">
        <h3>Response</h3>
        {response.status && (
          <div className="response-meta">
            <span 
              className="status-badge"
              style={{ backgroundColor: getStatusColor(response.status) }}
            >
              {response.status} {response.statusText}
            </span>
            <span className="time-badge">
              {response.responseTime}ms
            </span>
          </div>
        )}
      </div>
      <pre className="response-body">
        {JSON.stringify(response.error ? response : response.data, null, 2)}
      </pre>
    </div>
  );
}

export default ResponsePanel;