import { useEffect, useState } from "react";

const GENRES = ["action", "sci-fi", "drama", "thriller", "romance", "animation"];
const MOODS = ["mind-bending", "intense", "emotional", "fast-paced", "heartfelt", "dreamy", "dark", "twisty"];

function Home() {
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [selectedMoods, setSelectedMoods] = useState([]);
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8001";

  useEffect(() => {
    const savedFavorites = window.localStorage.getItem("cineversa-favorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("cineversa-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleSelection = (value, list, setList) => {
    setList((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    );
  };

  const toggleFavorite = (movieTitle) => {
    setFavorites((current) =>
      current.includes(movieTitle) ? current.filter((item) => item !== movieTitle) : [...current, movieTitle]
    );
  };

  const handleRandomPick = async () => {
    setIsLoading(true);
    setStatusMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ genres: selectedGenres, moods: selectedMoods }),
      });

      if (!response.ok) throw new Error("Request failed");

      const data = await response.json();
      const pool = data.movies || [];
      const randomMovie = pool[Math.floor(Math.random() * pool.length)] || null;
      setMovies(randomMovie ? [randomMovie] : []);
    } catch (error) {
      console.error(error);
      setMovies([]);
      setStatusMessage("The recommendation service is unavailable. Please make sure the backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRecommend = async () => {
    setIsLoading(true);
    setStatusMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ genres: selectedGenres, moods: selectedMoods }),
      });

      if (!response.ok) throw new Error("Request failed");

      const data = await response.json();
      setMovies(data.movies || []);
      if (!data.movies?.length) {
        setStatusMessage("No matches found, but we still picked a safe fallback suggestion.");
      }
    } catch (error) {
      console.error(error);
      setMovies([]);
      setStatusMessage("The recommendation service is unavailable. Please make sure the backend is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-group">
          <div className="logo-icon">🎬</div>
          <span className="logo-text">CineVersa</span>
        </div>
        <div className="header-status">
          <span className="status-indicator"></span>
          <span className="status-text">Movie recommender ready</span>
        </div>
      </header>

      <main className="main-content">
        <div className="intro-section">
          <h1>Find your next favorite movie</h1>
          <p>Select genres and moods, or grab a random pick.</p>
        </div>

        <div className="dashboard-grid">
          <div className="panel editor-panel">
            <div className="panel-header">
              <h2>Choose your vibe</h2>
            </div>

            <div className="textarea-wrapper" style={{ display: "block" }}>
              <div className="filter-group">
                <h3>Genres</h3>
                <div className="genre-list">
                  {GENRES.map((genre) => (
                    <button
                      key={genre}
                      className={`genre-chip ${selectedGenres.includes(genre) ? "selected" : ""}`}
                      onClick={() => toggleSelection(genre, selectedGenres, setSelectedGenres)}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h3>Moods</h3>
                <div className="genre-list">
                  {MOODS.map((mood) => (
                    <button
                      key={mood}
                      className={`genre-chip ${selectedMoods.includes(mood) ? "selected" : ""}`}
                      onClick={() => toggleSelection(mood, selectedMoods, setSelectedMoods)}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn btn-secondary" onClick={handleRandomPick} disabled={isLoading}>
                {isLoading ? "Picking..." : "Random Pick"}
              </button>
              <button className="btn btn-primary" onClick={handleRecommend} disabled={isLoading}>
                {isLoading ? "Getting picks..." : "Recommend Movies"}
              </button>
            </div>
          </div>

          <div className="panel results-panel">
            <div className="panel-header">
              <h2>Recommendations</h2>
            </div>

            {!movies.length && !isLoading && (
              <div className="empty-state">
                <h3>Pick a genre to begin</h3>
                <p>Your movie recommendations will appear here.</p>
                {statusMessage && <p className="status-message">{statusMessage}</p>}
              </div>
            )}

            {isLoading && (
              <div className="loading-state">
                <div className="pulse-ring"></div>
                <h3>Finding films...</h3>
                <p>We’re matching your taste with a few great options.</p>
              </div>
            )}

            {movies.length > 0 && !isLoading && (
              <div className="results-content">
                {favorites.length > 0 && (
                  <div className="favorites-panel">
                    <h3>Saved favorites</h3>
                    <div className="favorite-tags">
                      {favorites.map((title) => (
                        <span key={title} className="favorite-tag">
                          {title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {movies.map((movie) => (
                  <div className="movie-card" key={movie.title}>
                    <div className="movie-body">
                      <div className="movie-header-row">
                        <h3>{movie.title}</h3>
                        <button className="favorite-btn" onClick={() => toggleFavorite(movie.title)}>
                          {favorites.includes(movie.title) ? "★" : "☆"}
                        </button>
                      </div>
                      <p className="movie-meta">{movie.genre} • {movie.year}</p>
                      <p>{movie.description}</p>
                      <div className="movie-footer">
                        <span className="movie-rating">⭐ {movie.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>&copy; {new Date().getFullYear()} CineVersa. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;