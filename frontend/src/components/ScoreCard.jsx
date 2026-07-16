function ScoreCard({ score }) {
  // Secondary simulated metrics for a dashboard presentation
  const trustIndex = 84;
  const wordDensity = 91;
  const readabilityIndex = 72;
  
  return (
    <div className="score-card-wrapper">
      <div className="score-display-row">
        <div className="circular-progress" style={{ '--progress-val': score }}>
          <svg>
            <defs>
              <linearGradient id="score-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#d946ef" />
              </linearGradient>
            </defs>
            <circle className="bg-circle" cx="50" cy="50" r="45" />
            <circle className="progress-circle" cx="50" cy="50" r="45" />
          </svg>
          <div className="score-value">{score}</div>
        </div>
        <div className="score-info">
          <h4>GEO Visibility Index</h4>
          <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
            Excellent semantic mapping. Highly optimized for generative engine citation maps and retrieval.
          </p>
          <span className="score-status-badge good">Optimal Citation Fit</span>
        </div>
      </div>
      
      <div className="sub-metrics-grid">
        <div className="metric-item">
          <div className="metric-label">Citation Trust</div>
          <div className="metric-value">{trustIndex}%</div>
        </div>
        <div className="metric-item">
          <div className="metric-label">Fact Density</div>
          <div className="metric-value">{wordDensity}%</div>
        </div>
        <div className="metric-item">
          <div className="metric-label">Readability</div>
          <div className="metric-value">{readabilityIndex}%</div>
        </div>
      </div>
    </div>
  );
}

export default ScoreCard;