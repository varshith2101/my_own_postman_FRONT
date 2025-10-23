import { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import RequestPanel from './components/RequestPanel';
import ResponsePanel from './components/ResponsePanel';
import { apiService } from './services/api';
import './App.css';

function App() {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('');
  const [headers, setHeaders] = useState('');
  const [body, setBody] = useState('');
  const [params, setParams] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await apiService.getHistory();
      setHistory(data);
    } catch (error) {
      console.error('Error fetching history:', error);
    }
  };

  const sendRequest = async () => {
    if (!url) {
      alert('Please enter a URL');
      return;
    }

    setLoading(true);
    setResponse(null);

    try {
      const requestData = {
        method,
        url,
        headers: headers ? JSON.parse(headers) : {},
        body: body ? JSON.parse(body) : {},
        params: params ? JSON.parse(params) : {}
      };

      const data = await apiService.sendRequest(requestData);
      setResponse(data);
      fetchHistory();
    } catch (error) {
      setResponse({
        error: true,
        message: error.response?.data?.error || error.message
      });
    } finally {
      setLoading(false);
    }
  };

  const loadFromHistory = (item) => {
    setMethod(item.method);
    setUrl(item.url);
    setHeaders(JSON.stringify(item.headers, null, 2));
    setBody(JSON.stringify(item.body, null, 2));
    setParams(JSON.stringify(item.params, null, 2));
    setShowHistory(false);
  };

  const deleteHistory = async (id) => {
    try {
      await apiService.deleteHistory(id);
      fetchHistory();
    } catch (error) {
      console.error('Error deleting history:', error);
    }
  };

  return (
    <div className="app">
      <Header />
      
      <div className="container">
        <Sidebar 
          history={history}
          showHistory={showHistory}
          setShowHistory={setShowHistory}
          loadFromHistory={loadFromHistory}
          deleteHistory={deleteHistory}
        />

        <div className="main-content">
          {!showHistory && (
            <>
              <RequestPanel
                method={method}
                setMethod={setMethod}
                url={url}
                setUrl={setUrl}
                headers={headers}
                setHeaders={setHeaders}
                body={body}
                setBody={setBody}
                params={params}
                setParams={setParams}
                sendRequest={sendRequest}
                loading={loading}
              />

              {response && <ResponsePanel response={response} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;