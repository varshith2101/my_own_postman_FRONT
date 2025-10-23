import { useState } from 'react';
import RequestBar from './RequestBar';
import RequestTabs from './RequestTabs';

function RequestPanel({
  method,
  setMethod,
  url,
  setUrl,
  headers,
  setHeaders,
  body,
  setBody,
  params,
  setParams,
  sendRequest,
  loading
}) {
  const [activeTab, setActiveTab] = useState('body');

  return (
    <div className="request-section">
      <RequestBar
        method={method}
        setMethod={setMethod}
        url={url}
        setUrl={setUrl}
        sendRequest={sendRequest}
        loading={loading}
      />

      <RequestTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        params={params}
        setParams={setParams}
        headers={headers}
        setHeaders={setHeaders}
        body={body}
        setBody={setBody}
      />
    </div>
  );
}

export default RequestPanel;