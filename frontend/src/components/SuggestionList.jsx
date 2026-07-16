function SuggestionList({ suggestions }) {
  return (
    <div className="suggestions-wrapper">
      <h3>Optimization Guidelines</h3>
      <ul className="suggestions-list">
        {suggestions.map((item, index) => (
          <li key={index} className="suggestion-item">
            <span className="suggestion-bullet">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SuggestionList;