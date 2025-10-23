import HistoryItem from './HistoryItem';

function Sidebar({ history, showHistory, setShowHistory, loadFromHistory, deleteHistory }) {
  return (
    <div className="sidebar">
      <button 
        className={`tab-btn ${!showHistory ? 'active' : ''}`}
        onClick={() => setShowHistory(false)}
      >
        New Request
      </button>
      <button 
        className={`tab-btn ${showHistory ? 'active' : ''}`}
        onClick={() => setShowHistory(true)}
      >
        History ({history.length})
      </button>

      {showHistory && (
        <div className="history-list">
          {history.map((item) => (
            <HistoryItem
              key={item._id}
              item={item}
              onLoad={loadFromHistory}
              onDelete={deleteHistory}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Sidebar;