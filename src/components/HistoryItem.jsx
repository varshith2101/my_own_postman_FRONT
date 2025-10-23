function HistoryItem({ item, onLoad, onDelete }) {
  return (
    <div className="history-item">
      <div onClick={() => onLoad(item)}>
        <span className={`method-badge ${item.method.toLowerCase()}`}>
          {item.method}
        </span>
        <div className="history-url">{item.url}</div>
        <div className="history-time">
          {new Date(item.createdAt).toLocaleString()}
        </div>
      </div>
      <button 
        className="delete-btn"
        onClick={(e) => {
          e.stopPropagation();
          onDelete(item._id);
        }}
      >
        ×
      </button>
    </div>
  );
}

export default HistoryItem;