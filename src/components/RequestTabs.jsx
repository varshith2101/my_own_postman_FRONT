function RequestTabs({
  activeTab,
  setActiveTab,
  params,
  setParams,
  headers,
  setHeaders,
  body,
  setBody
}) {
  return (
    <>
      <div className="tabs">
        <button 
          className={activeTab === 'params' ? 'active' : ''}
          onClick={() => setActiveTab('params')}
        >
          Params
        </button>
        <button 
          className={activeTab === 'headers' ? 'active' : ''}
          onClick={() => setActiveTab('headers')}
        >
          Headers
        </button>
        <button 
          className={activeTab === 'body' ? 'active' : ''}
          onClick={() => setActiveTab('body')}
        >
          Body
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'params' && (
          <textarea
            value={params}
            onChange={(e) => setParams(e.target.value)}
            placeholder='{"key": "value"}'
            className="editor"
          />
        )}
        {activeTab === 'headers' && (
          <textarea
            value={headers}
            onChange={(e) => setHeaders(e.target.value)}
            placeholder='{"Content-Type": "application/json"}'
            className="editor"
          />
        )}
        {activeTab === 'body' && (
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder='{"key": "value"}'
            className="editor"
          />
        )}
      </div>
    </>
  );
}

export default RequestTabs;