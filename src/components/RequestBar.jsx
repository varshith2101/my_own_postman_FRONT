function RequestBar({ method, setMethod, url, setUrl, sendRequest, loading }) {
  return (
    <div className="request-bar">
      <select 
        value={method} 
        onChange={(e) => setMethod(e.target.value)}
        className="method-select"
      >
        <option value="GET">GET</option>
        <option value="POST">POST</option>
        <option value="PUT">PUT</option>
        <option value="PATCH">PATCH</option>
        <option value="DELETE">DELETE</option>
      </select>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter request URL"
        className="url-input"
        onKeyPress={(e) => e.key === 'Enter' && sendRequest()}
      />
      <button 
        onClick={sendRequest} 
        disabled={loading}
        className="send-btn"
      >
        {loading ? 'Sending...' : 'Send'}
      </button>
    </div>
  );
}

export default RequestBar;