import { useState } from "react";
import ScoreCard from "../components/ScoreCard";
import SuggestionList from "../components/SuggestionList";

function Home() {
  const [content, setContent] = useState("");
  const [score, setScore] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  const handleContentChange = (e) => {
    const text = e.target.value;
    setContent(text);
    const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    setWordCount(words);
  };

  const handleAnalyze = async () => {
    if (!content.trim()) return;

    setIsAnalyzing(true);
    
    const apiPromise = fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content }),
    }).then(async (res) => {
      if (!res.ok) {
        throw new Error(`Error: ${res.status}`);
      }
      return res.json();
    });

    const delayPromise = new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      const [data] = await Promise.all([apiPromise, delayPromise]);
      setScore(data.score);
      setSuggestions(data.suggestions);
    } catch (error) {
      console.error("Failed to analyze content:", error);
      setScore(0);
      setSuggestions([
        "Unable to connect to the CiteEngine AI analysis backend. Please check your network and verify the server is running."
      ]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClear = () => {
    setContent("");
    setScore(null);
    setSuggestions([]);
    setWordCount(0);
  };

  return (
    <div className="app-container">
      {/* Navbar/Header */}
      <header className="app-header">
        <div className="logo-group">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="logo-text">CiteEngine <span className="logo-accent">AI</span></span>
        </div>
        <div className="header-status">
          <span className="status-indicator"></span>
          <span className="status-text">Engine Online</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        <div className="intro-section">
          <h1>Generative Engine Optimizer</h1>
          <p>
            Verify citation likelihood, compute GEO scoring metrics, and transform content for maximum visibility in AI search systems.
          </p>
        </div>

        <div className="dashboard-grid">
          {/* Left Panel: Editor */}
          <div className="panel editor-panel">
            <div className="panel-header">
              <h2>Document Editor</h2>
              <span className="word-counter">{wordCount} words</span>
            </div>
            <div className="textarea-wrapper">
              <textarea
                placeholder="Paste or write your article content here (minimum 50 words recommended for accurate scoring)..."
                value={content}
                onChange={handleContentChange}
                disabled={isAnalyzing}
              />
            </div>
            <div className="action-buttons">
              <button 
                className="btn btn-secondary" 
                onClick={handleClear}
                disabled={isAnalyzing || !content}
              >
                Clear
              </button>
              <button 
                className="btn btn-primary" 
                onClick={handleAnalyze}
                disabled={isAnalyzing || !content.trim()}
              >
                {isAnalyzing ? (
                  <span className="loading-spinner-container">
                    <span className="spinner"></span>
                    Analyzing...
                  </span>
                ) : (
                  "Analyze Content"
                )}
              </button>
            </div>
          </div>

          {/* Right Panel: Metrics/Results */}
          <div className="panel results-panel">
            <div className="panel-header">
              <h2>Analysis Report</h2>
            </div>
            
            {!score && !isAnalyzing && (
              <div className="empty-state">
                <div className="empty-icon">
                  <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <h3>Awaiting Analysis</h3>
                <p>Provide content in the editor panel and trigger analysis to generate a GEO visibility report.</p>
              </div>
            )}

            {isAnalyzing && (
              <div className="loading-state">
                <div className="pulse-ring"></div>
                <h3>Running Citation Audits...</h3>
                <p>Evaluating semantic alignment, structural citations, and fact density.</p>
              </div>
            )}

            {score && !isAnalyzing && (
              <div className="results-content">
                <ScoreCard score={score} />
                
                {suggestions.length > 0 && (
                  <SuggestionList suggestions={suggestions} />
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} CiteEngine AI. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;